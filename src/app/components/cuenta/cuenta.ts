import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tabla } from '../../shared/table/table';
import { Buscador } from '../../shared/buscador/buscador';
import { Mensaje } from '../../shared/mensaje/mensaje';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ClienteDto, CuentaDto } from '../../interfaces/interface.dto';
import { Api } from '../../services/api';

@Component({
  standalone: true,
  selector: 'app-cuenta',
  imports: [Buscador, Tabla, Mensaje, CommonModule, FormsModule, RouterModule],
  templateUrl: './cuenta.html',
  styleUrl: './cuenta.css',
})
export class Cuenta implements OnInit {


  pagina: number = 0;
  valor!: number;
  cabeceras: string[] = []
  datos: string[][] = [];
  cuentas: CuentaDto[] = []
  registros: CuentaDto[] = []
  btnCancelar: boolean = false;
  mostrar: boolean = false;
  abrirFormulario: boolean = false
  mensaje: string = '';
  cuenta!: CuentaDto
  cliente!: ClienteDto;
  parametro!: any

  constructor(
    private cdr: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute,
    private apiService: Api
  ) {
    this.inicializar()
    this.cabeceras = ['Id', 'Numero cuenta', 'Tipo cuenta', 'Saldo inicial', 'Estado', 'Cliente', 'Acciones']
  }


  ngOnInit() {
    this.listar(this.pagina)
    this.parametro = this.route.snapshot.paramMap.get('idCliente')
    this.parametro ? this.buscarCliente() : this.abrirFormulario = false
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
    this.cliente = {
      clienteId: null as number | null,
      nombre: '',
      genero: '',
      edad: null as number | null,
      identificacion: '',
      direccion: '',
      telefono: '',
      contrasena: '',
      estado: false
    };
  }

  enviar(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.cuenta.idCliente = this.cliente.clienteId
    this.cuenta.id !== null ? this.editar() : this.crear()
    this.inicializar()
  }

  crear() {
    this.apiService.crearCuenta(this.cuenta).subscribe({
      next: (respuesta) => {
        this.abrirFormulario = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Cuenta registrada con exito')
        setTimeout(() => {
          this.router.navigateByUrl(`/mantenimiento/cuenta`)
        }, 2000);
      },
      error: (err) => {
        this.abrirFormulario = false;
        this.mostrarMensaje('Error al registrar cuenta')
        console.error('Error:', err);
        this.cdr.detectChanges();
      },
    })
  }

  editar() {
    this.apiService.editarCuenta(this.cuenta).subscribe({
      next: (respuesta) => {
        this.abrirFormulario = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Cuenta actualizado con exito')
      },
      error: (err) => {
        this.abrirFormulario = false;
        this.mostrarMensaje('Error al actualizar cuenta')
        console.error('Error:', err);
        this.cdr.detectChanges();

      },
    })
  }

  listar(pagina: number) {
    this.pagina = pagina;
    this.apiService.listarCuenta(pagina).subscribe({
      next: (respuesta) => {
        this.agregar(respuesta)
        this.cuentas = respuesta;
        this.datos = this.generarDatos(respuesta)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  eliminar() {
    this.apiService.eliminarCuenta(this.cuenta.id!).subscribe({
      next: (respuesta) => {
        this.listar(this.pagina)
      },
      error: (err) => {
        this.mostrarMensaje('Error al eliminar cuenta')
        console.error('Error:', err);
        this.cdr.detectChanges();
      },
    })
  }

  agregar(nuevos: CuentaDto[]) {
    const idsExistentes = new Set(this.registros.map(c => c.id));
    const filtrados = nuevos.filter(c => !idsExistentes.has(c.id));
    this.registros = [...this.registros, ...filtrados];
  }

  buscar(texto: any) {
    const termino = texto.toLowerCase().trim();
    const cuentas = this.registros.filter(obj =>
      this.buscarEnObjeto(obj, termino)
    );
    this.datos = this.generarDatos([...cuentas]);
  }

  buscarCliente() {
    this.apiService.buscarCliente(Number(this.parametro)).subscribe({
      next: (respuesta) => {
        this.cliente = respuesta
        this.abrirFormulario = true
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.abrirFormulario = false;
        this.mostrarMensaje('Error al buscar cliente')
        console.error('Error:', err);
      },
    })
  }

  generarDatos(cuentas: any[]) {
    const datos = cuentas.map(cuenta => [
      cuenta.id!.toString(),
      cuenta.numeroCuenta,
      cuenta.tipoCuenta,
      cuenta.saldoInicial!.toString(),
      cuenta.estado ? 'Activo' : 'Inactivo',
      cuenta.cliente.nombre.toString(),
      'acciones'
    ]);
    return datos;
  }

  seleccionarCliente() {
    if (this.parametro) {
      this.buscarCliente()
    }
    else {
      this.mostrar = true
      this.mensaje = 'Antes de crear una cuenta debe seleccionar un cliente'
      this.btnCancelar = true
    }
  }

  leer(idCuenta: any) {
    this.abrirFormulario = true;
    this.cargar(idCuenta)
  }

  cargar(idCuenta: any) {
    let id = parseInt(idCuenta);
    let cuenta: any = this.cuentas.find(cuenta => cuenta.id === id)
    if (!cuenta) return
    this.cuenta = { ...cuenta }
    this.cliente = { ...cuenta.cliente }
    this.cdr.detectChanges();
  }

  cambiarPagina(pagina: any) {
    this.cuentas = [];
    let validacion = pagina - 1;
    this.listar(validacion);
  }

  abrirMensaje(idCuenta: any) {
    this.mostrar = true;
    this.btnCancelar = true;
    this.cargar(idCuenta)
    this.mensaje = `¿Elminar numero de cuenta ${this.cuenta.numeroCuenta}?`
  }

  cerrarMensaje(accion: any) {
    this.mostrar = false;
    if (this.cuenta.id !== null && accion === 'eliminar') {
      this.eliminar()
      return
    }
    if (accion !== 'cerrar') {
      this.router.navigate(['/mantenimiento/cliente'], {
        queryParams: { seleccionar: 'cuenta' }
      });
    }
  }

  cerrarModal() {
    this.abrirFormulario = false
  }

  mostrarMensaje(mensaje: string) {
    this.mostrar = true;
    this.btnCancelar = false;
    this.mensaje = mensaje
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


}
