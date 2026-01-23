import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-mensaje',
  imports: [CommonModule],
  templateUrl: './mensaje.html',
  styleUrl: './mensaje.css'
})
export class Mensaje {

  @Input() mensaje: string = ''
  @Output() cerrar = new EventEmitter<any>();
  @Input() btnCancelar: boolean = false


  cerrarModal(accion: any) {
    this.cerrar.emit(accion)
  }

}
