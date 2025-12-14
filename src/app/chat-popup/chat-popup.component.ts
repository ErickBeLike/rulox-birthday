import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-popup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chat-popup.component.html',
  styleUrls: ['./chat-popup.component.scss']
})
export class ChatPopupComponent implements OnInit, AfterViewChecked {
  
  @ViewChild('scrollMe') private myScrollContainer!: ElementRef;

  isOpen = false; // Empieza cerrado (oculto)
  messages: { text: string; isMe: boolean }[] = [];

  // EL GUION DEL CHAT PRIVADO
  private script = [
    { text: 'Eeeeh! 🎉', delay: 500 },
    { text: 'Que no se te olvide reclamar el regalo', delay: 1500 },
    { text: 'Aunque es lo primero en notificar Steam 😅', delay: 1500 },
    { text: 'Espero te guste tanto el regalo (que corra bien) como el mini detalle 🎁', delay: 2500 },
    { text: 'Le metí ganas al código, fue un reto hacerlo', delay: 3000 },
    { text: 'Solo espero que las proporciones no se rompan al subirlo, jeje', delay: 2500 },
    { text: 'No preguntes por qué kindred está de fondo, solo gózalo', delay: 2500 },
    { text: 'En fin, feliz cumpleaños ObesusMaximus 🎂', delay: 3000 },
    { text: 'Deberías de darle a encontrar partida? no sé si Erick de ese momento le metió funcionalidad', delay: 5000 }
    
  ];

  ngOnInit() {
    // 1. Esperar 2 segundos antes de aparecer (POP-UP)
    setTimeout(() => {
      this.isOpen = true;
      this.playIncomingSound(); // Opcional: Sonido de mensaje
      this.runScript();
    }, 2000);
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  runScript() {
    let currentDelay = 0;
    
    this.script.forEach((line) => {
      currentDelay += line.delay;
      setTimeout(() => {
        this.messages.push({ text: line.text, isMe: false }); // isMe: false porque te lo envían a ti
        this.playMessageSound();
      }, currentDelay);
    });
  }

  scrollToBottom(): void {
    try {
      this.myScrollContainer.nativeElement.scrollTop = this.myScrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

  closeChat() {
    this.isOpen = false;
  }

  // Simulaciones de sonido (puedes agregar archivos reales si quieres)
  playIncomingSound() { /* Logic for sound */ }
  playMessageSound() { /* Logic for sound */ }
}