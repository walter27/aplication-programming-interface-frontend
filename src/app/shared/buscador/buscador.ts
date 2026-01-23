import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-buscador',
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.html',
  styleUrl: './buscador.css',
})
export class Buscador {

  @Output() open = new EventEmitter<void>();
  @Output() texto = new EventEmitter<any>();
  palabra: string = '';

  abrirModal() {
    this.open.emit();
  }

  buscar() {
    this.texto.emit(this.palabra)
  }

}
