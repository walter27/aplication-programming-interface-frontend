import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, output, Output, signal, Signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-table',
  imports: [CommonModule, RouterModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Tabla {

  @Input() cabeceras: any[] = [];
  @Input() datos: any[] = []
  @Output() pagina = new EventEmitter<number>();
  @Output() cargar = new EventEmitter<number>();
  @Output() abrir = new EventEmitter<number>();

  seleccion: boolean = false;
  acciones: boolean = false
  origen: string = ''

  pageSize = 5;
  paginaActual = 1

  constructor(
    private route: ActivatedRoute,
    private router: Router) {
  }

  ngOnInit() {
    let origen: any = this.route.snapshot.queryParamMap.get('seleccionar');
    if (origen) {
      this.seleccion = true
      this.origen = origen
    }
    let accion = this.cabeceras.find(cabecera => cabecera === 'Acciones')
    if (accion) this.acciones = true
  }

  get totalPaginas(): number {
    return 10;
  }

  get datosPaginados(): string[][] {
    const inicio = (this.paginaActual - 1) * this.pageSize;
    return this.datos.slice(inicio, inicio + this.pageSize);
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

  editaFilar(id: any) {
    this.cargar.emit(id);
  }

  cambiarPagina(p: any) {
    if (p < 1 || p > this.totalPaginas) return;
    this.paginaActual = p;
    this.pagina.emit(p);
  }

  abrirModal(id: any) {
    this.abrir.emit(id)
  }

  seleccionar(id: any) {
    this.router.navigateByUrl(`/mantenimiento/${this.origen}/${id}`)
  }

}
