import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Tabla {

  @Input() cabeceras: any[] = [];
  @Input() datos: any[] = []
  @Output() pagina = new EventEmitter<number>();
  @Output() cargar = new EventEmitter<void>();
  @Output() abrir = new EventEmitter<void>();


  pageSize = 5;
  paginaActual = 1

  get totalPaginas(): number {
    return 10;
  }

  get datosPaginados(): string[][] {
    const inicio = (this.paginaActual - 1) * this.pageSize;
    return this.datos.slice(inicio, inicio + this.pageSize);
  }

  editaFilar(idCliente: any) {
    this.cargar.emit(idCliente);
    console.log(idCliente);

  }

  cambiarPagina(p: any) {
    if (p < 1 || p > this.totalPaginas) return;
    this.paginaActual = p;
    this.pagina.emit(p);
  }

  get paginasVisibles(): (number | string)[] {
    const total = this.totalPaginas;
    const actual = this.paginaActual;
    const paginas: (number | string)[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) paginas.push(i);
    } else {
      paginas.push(1);

      if (actual > 4) paginas.push('...');

      const inicio = Math.max(2, actual - 1);
      const fin = Math.min(total - 1, actual + 1);

      for (let i = inicio; i <= fin; i++) {
        paginas.push(i);
      }

      if (actual < total - 3) paginas.push('...');

      paginas.push(total);
    }

    return paginas;
  }

  abrirModal(idCliente: any) {
    console.log("Brir modal");
    this.abrir.emit(idCliente)
  }



}
