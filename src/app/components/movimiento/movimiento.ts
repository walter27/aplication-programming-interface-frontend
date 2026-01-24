import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Buscador } from '../../shared/buscador/buscador';
import { Tabla } from '../../shared/table/table';
import { Mensaje } from '../../shared/mensaje/mensaje';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CuentaDto, MovimientoDto } from '../../interfaces/interface.dto';
import { Api } from '../../services/api';

@Component({
  standalone: true,
  selector: 'app-movimiento',
  imports: [Buscador, Tabla, Mensaje, CommonModule, FormsModule, RouterModule],
  templateUrl: './movimiento.html',
  styleUrl: './movimiento.css',
})
export class Movimiento implements OnInit {

  cuenta!: CuentaDto
  movimiento!: MovimientoDto
  cabeceras: string[] = []
  datos: string[][] = [];
  movimientos: MovimientoDto[] = []
  registros: MovimientoDto[] = []
  abrirFormulario: boolean = false
  btnCancelar: boolean = false
  mostrar: boolean = false
  mensaje: string = ''
  parametro!: any
  pagina: number = 0



  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private apiService: Api
  ) {
    this.inicializar()
    this.cabeceras = ['Id', 'Fecha', 'Tipo movimiento', 'Valor', 'Saldo', 'Numero cuenta', 'Acciones']
  }

  ngOnInit() {
    this.listar(this.pagina)
    this.parametro = this.route.snapshot.paramMap.get('idCuenta')
    this.parametro ? this.buscarCuenta() : this.abrirFormulario = false
  }

  inicializar() {
    this.cuenta = {
      id: null as number | null,
      estado: false,
      idCliente: null as number | null,
      saldoInicial: null as number | null,
      numeroCuenta: '',
      tipoCuenta: ''

    }
    this.movimiento = {
      id: null,
      fecha: '',
      saldo: null,
      tipoMovimiento: '',
      valor: null,
      idCuenta: null
    }
  }

  enviar(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.movimiento.idCuenta = this.cuenta.id
    this.movimiento.id !== null ? this.editar() : this.crear()
    this.inicializar()
  }

  editar() {
    this.apiService.editarMovimiento(this.movimiento).subscribe({
      next: (respuesta) => {
        this.abrirFormulario = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Movimiento actualizado con exito')
      },
      error: (err) => {
        this.abrirFormulario = false;
        this.mostrarMensaje(err.error.message)
        console.error('Error:', err);
      },
    })
  }

  crear() {
    this.convertirAFormatoISO()
    this.apiService.crearMovimiento(this.movimiento).subscribe({
      next: (respuesta) => {
        this.abrirFormulario = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Movimiento registrada con exito')
        setTimeout(() => {
          this.router.navigateByUrl(`/mantenimiento/movimiento`)
        }, 2000);
      },
      error: (err: any) => {
        this.abrirFormulario = false;
        this.mostrarMensaje(err.error.mensaje)
        console.error('Error:', err);
        this.cdr.detectChanges();
      },
    })
  }

  listar(pagina: number) {
    this.pagina = pagina;
    this.apiService.listarMovimiento(pagina).subscribe({
      next: (respuesta) => {
        this.agregar(respuesta)
        this.movimientos = respuesta;
        this.datos = this.generarDatos(respuesta)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  eliminar() {
    this.apiService.eliminarMovimiento(this.movimiento.id!).subscribe({
      next: (respuesta) => {
        this.listar(this.pagina)
      },
      error: (err) => {
        this.mostrarMensaje('Error al eliminar movimiento')
        console.error('Error:', err);
        this.cdr.detectChanges();
      },
    })
  }


  agregar(nuevos: MovimientoDto[]) {
    const idsExistentes = new Set(this.registros.map(c => c.id));
    const filtrados = nuevos.filter(c => !idsExistentes.has(c.id));
    this.registros = [...this.registros, ...filtrados];
  }

  generarDatos(movimientos: any[]) {
    const datos = movimientos.map(movimiento => [
      movimiento.id!.toString(),
      movimiento.fecha,
      movimiento.tipoMovimiento,
      movimiento.valor!.toString(),
      movimiento.saldo.toString(),
      movimiento.cuenta.numeroCuenta,
      'acciones'
    ]);
    return datos;
  }

  buscar(texto: any) {
    const termino = texto.toLowerCase().trim();
    const movimientos = this.registros.filter(obj =>
      this.buscarEnObjeto(obj, termino)
    );
    this.datos = this.generarDatos([...movimientos]);
  }

  buscarCuenta() {
    this.apiService.buscarCuenta(Number(this.parametro)).subscribe({
      next: (respuesta) => {
        const hoy = new Date();
        this.abrirFormulario = true
        this.cuenta = respuesta
        this.movimiento.fecha = hoy.toISOString().split('T')[0];
        this.buscarUltimo()
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.abrirFormulario = false;
        this.mostrarMensaje('Error al buscar cuenta')
        console.error('Error:', err);
      },
    })
  }

  buscarUltimo() {
    this.apiService.buscarMovimiento(Number(this.parametro)).subscribe({
      next: (respuesta) => {
        this.movimiento.saldo = respuesta.saldo
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.movimiento.saldo = this.cuenta.saldoInicial
        this.cdr.detectChanges();
      },
    })
  }

  leer(idMovimiento: any) {
    this.abrirFormulario = true;
    this.cargar(idMovimiento)
  }

  cargar(idMovimiento: any) {
    let id = parseInt(idMovimiento);
    let movimiento: any = this.movimientos.find(movimiento => movimiento.id === id)
    if (!movimiento) return
    this.movimiento = { ...movimiento }
    this.cuenta = { ...movimiento.cuenta }
    this.cdr.detectChanges();
  }



  seleccionarCuenta() {
    if (this.parametro) {
      this.buscarCuenta()
    }
    else {
      this.mostrar = true
      this.mensaje = 'Antes de crear una transacion debes seleccionar una cuenta'
      this.btnCancelar = true
    }
  }

  convertirAFormatoISO() {
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    this.movimiento.fecha = `${this.movimiento.fecha}T${hh}:${mm}:${ss}`;
    console.log('FECHAAA', this.movimiento.fecha);

  }

  cambiarPagina(pagina: any) {
    this.movimientos = [];
    let validacion = pagina - 1;
    this.listar(validacion);
  }

  abrirMensaje(idMovimiento: any) {
    this.mostrar = true;
    this.btnCancelar = true;
    this.cargar(idMovimiento)
    this.mensaje = `¿Elminar transaccion del numero de cuenta ${this.cuenta.numeroCuenta}?`
  }

  cerrarMensaje(accion: any) {
    this.mostrar = false;
    if (this.movimiento.id !== null && accion === 'eliminar') {
      this.eliminar()
      return
    }
    if (accion !== 'cerrar') {
      this.router.navigate(['/mantenimiento/cuenta'], {
        queryParams: { seleccionar: 'movimiento' }
      });
      return
    }
    this.router.navigateByUrl(`/mantenimiento/movimiento`)
  }


  buscarEnObjeto(valor: any, termino: string): boolean {
    if (valor == null) return false;

    if (typeof valor !== 'object') {
      return String(valor).toLowerCase().includes(termino);
    }

    if (Array.isArray(valor)) {
      return valor.some(v => this.buscarEnObjeto(v, termino));
    }

    return Object.values(valor).some(v =>
      this.buscarEnObjeto(v, termino)
    );
  }

  mostrarMensaje(mensaje: string) {
    this.mostrar = true;
    this.btnCancelar = false;
    this.mensaje = mensaje
  }

  cerrarModal() {
    this.abrirFormulario = false
  }



}
