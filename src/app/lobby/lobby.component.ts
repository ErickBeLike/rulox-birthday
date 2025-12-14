import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatPopupComponent } from '../chat-popup/chat-popup.component';
import { MatchFoundComponent } from '../match-found/match-found.component';

@Component({
  selector: 'app-lobby',
  imports: [CommonModule, ChatPopupComponent, MatchFoundComponent],
  templateUrl: './lobby.component.html',
  styleUrl: './lobby.component.scss'
})
export class LobbyComponent {
  isMatchFound = false;

  // Función que llama el botón "FIND MATCH"
  onFindMatch() {
    // Simulamos que busca partida unos segundos (opcional)
    // O lo mostramos directo:
    this.isMatchFound = true;
  }

  // Cuando le da ACEPTAR en el modal
  onGiftAccepted() {
    this.isMatchFound = false;
    alert("Pero aquí no, gorrrrdoooo, el regalo está en Steam :)");
    // Aquí pondremos la lógica para mostrar el regalo real después
  }

  onGiftDeclined() {
    this.isMatchFound = false;
    // Qué aguafiestas jajaja
  }

}
