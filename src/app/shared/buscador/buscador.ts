import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-buscador',
  imports: [CommonModule],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador {

  @Output() open = new EventEmitter<void>();

  openModal() {
    this.open.emit();
  }

}
