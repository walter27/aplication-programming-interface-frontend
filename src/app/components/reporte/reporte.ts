import { ChangeDetectorRef, Component } from '@angular/core';
import { Tabla } from '../../shared/table/table';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Api } from '../../services/api';
import { ReporteDto } from '../../interfaces/interface.dto';

@Component({
  standalone: true,
  selector: 'app-reporte',
  imports: [Tabla, CommonModule, FormsModule, RouterModule],
  templateUrl: './reporte.html',
  styleUrl: './reporte.css',
})
export class Reporte {

  fechaInicio!: string;
  fechaFin!: string;
  cargando = false;
  cabeceras: String[] = []
  datos: string[][] = [];
  reportes: ReporteDto[] = []
  pdf: string = ''

  constructor(
    private cdr: ChangeDetectorRef,
    private apiService: Api
  ) { }

  ngOnInit() {
    this.cabeceras = ['Fecha', 'Cliente', 'Numero cuenta', 'Tipo', 'Saldo incial', 'Estado', 'Movimiento', 'Saldo disponible']
  }


  onFechaInicioChange() {
    if (this.fechaFin && this.fechaFin < this.fechaInicio) {
      this.fechaFin = '';
    }
  }

  buscar() {
    this.cargando = true
    this.generarReporte()
  }

  generarReporte() {
    this.apiService.generarReporte(this.fechaInicio, this.fechaFin, 'reporte').subscribe({
      next: (respuesta) => {
        this.reportes = respuesta
        this.datos = this.generarDatos(this.reportes)
        console.log(this.datos);

        this.cargando = false
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
        this.cargando = false
        this.cdr.detectChanges();
      },
    })
  }

  generarPdf() {
    this.apiService.generarReporte(this.fechaInicio, this.fechaFin, 'pdf').subscribe({
      next: (respuesta) => {
        this.pdf = respuesta
        this.descargarPdfBase64(this.pdf, 'reporte')
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  generarDatos(resportes: any[]) {
    const datos = resportes.map(reporte => [
      reporte.fecha,
      reporte.cliente,
      reporte.numeroCuenta,
      reporte.tipo,
      reporte.saldoInicial.toString(),
      reporte.estado ? 'Activo' : 'Inactivo',
      reporte.movimiento,
      reporte.saldoDisponible.toString()
    ]);
    return datos;
  }

  convertirAFormatoISO() {
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    this.fechaInicio = `${this.fechaFin}T${hh}:${mm}:${ss}`;
    this.fechaFin = `${this.fechaFin}T${hh}:${mm}:${ss}`;
  }

  descargarPdfBase64(base64: string, nombreArchivo: string) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], { type: 'application/pdf' });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    a.click();

    window.URL.revokeObjectURL(url);
  }

}
