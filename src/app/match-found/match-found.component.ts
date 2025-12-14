import {
  Component,
  EventEmitter,
  OnInit,
  OnDestroy,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-found',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './match-found.component.html',
  styleUrls: ['./match-found.component.scss'],
})
export class MatchFoundComponent implements OnInit, OnDestroy {
  @Output() onAccept = new EventEmitter<void>();
  @Output() onDecline = new EventEmitter<void>();

  timer: number = 10;
  private countdownInterval: any;

  private matchSoundAudio: HTMLAudioElement | null = null;

  // NUEVAS VARIABLES DE ESTADO
  showResult: boolean = false; // ¿Mostramos el modal de resultado?
  resultTitle: string = '';
  resultText: string = '';
  isTimeoutMessage: boolean = false; // Para dar estilo diferente si es el mensaje troll

  ngOnInit() {
    this.playMatchSound();
    this.startCountdown();
  }

  ngOnDestroy() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval);
    }
  }

  startCountdown() {
    this.countdownInterval = setInterval(() => {
      this.timer--;
      if (this.timer <= 0) {
        clearInterval(this.countdownInterval);
        // TIMEOUT ALCANZADO: Mostrar mensaje troll
        this.handleTimeout();
      }
    }, 1000);
  }

  // Cuando da click en ACEPTAR
  accept() {
    clearInterval(this.countdownInterval);
    this.stopMatchSound();
    this.playLockInSound();

    // Configurar mensaje de ÉXITO
    this.resultTitle = '¡PARTIDA ACEPTADA!';
    this.resultText =
      'Felicidades Invocador. Prepárate para recibir tu botín de cumpleaños.';
    this.isTimeoutMessage = false;
    this.showResult = true; // Mostrar el nuevo modal
  }

  // Cuando se acaba el tiempo
  handleTimeout() {
    // Configurar mensaje TROLL (AFK)
    this.resultTitle = 'INACTIVIDAD DETECTADA';
    // El texto glorioso:
    this.resultText =
      'Eres tan obeso que te pusiste a probar qué hacía este coso al terminar, qué cabrón pero ahora lo sabes, qué bueno que el Erick del pasado decidió meter esto a prueba de obesos como tú, en fin, es hora de que reclames tu regalo';
    this.isTimeoutMessage = true;
    this.showResult = true; // Mostrar el nuevo modal
  }

  // Este es el botón final del nuevo modal
  finishFlow() {
    // Aquí sí emitimos el evento final al Lobby para que cierre todo
    this.onAccept.emit();
  }

  decline() {
    clearInterval(this.countdownInterval);
    this.stopMatchSound();
    this.onDecline.emit();
  }

  playMatchSound() {
    // USAMOS 'this.matchSoundAudio' EN LUGAR DE 'const audio'
    this.matchSoundAudio = new Audio('audios/cosomatch.mp3');
    this.matchSoundAudio.volume = 0.6;
    this.matchSoundAudio.play().catch((e) => console.log('Autoplay bloqueado'));
  }

  playLockInSound() {
    const audio = new Audio('audios/cosoaccept.mp3');

    audio.volume = 0.6; // Ajusta el volumen si lo sientes muy fuerte o muy bajo
    audio
      .play()
      .catch((e) =>
        console.warn('Error reproduciendo el sonido de aceptar local', e)
      );
  }

  stopMatchSound() {
    if (this.matchSoundAudio) {
      this.matchSoundAudio.pause(); // Pausa
      this.matchSoundAudio.currentTime = 0; // Reinicia al principio
    }
  }
}
