import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Buscador } from '../../shared/buscador/buscador';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteDto } from '../../interfaces/interface.dto';
import { Api } from '../../services/api';
import { Tabla } from '../../shared/table/table';
import { Mensaje } from '../../shared/mensaje/mensaje';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-cliente',
  imports: [Buscador, Tabla, Mensaje, CommonModule, FormsModule, RouterModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente implements OnInit {

  mensaje: string = '';
  pagina = 0;
  abrir = false;
  mostrar = false
  btnCancelar = false;
  seleccionar: boolean = false;
  cliente!: ClienteDto;
  cabeceras: string[] = [];
  datos: string[][] = [];
  clientes: ClienteDto[] = []
  registros: ClienteDto[] = []

  constructor(
    private apiService: Api,
    private cdr: ChangeDetectorRef
  ) {
    this.nuevo();
    this.cabeceras = ['Id', 'Nombre', 'Genero', 'Edad', 'Identificacion', 'Dirección', 'Télefono', 'Contrasena', 'Estado', 'Acciones']
  }

  nuevo() {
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

  ngOnInit() {


    this.listar(this.pagina)

  }

  leer(idCliente: any) {
    this.abrir = true;
    this.cargar(idCliente)
  }

  cargar(idCliente: any) {
    let id = parseInt(idCliente);
    let cliente = this.clientes.find(cliente => cliente.clienteId === id)
    if (cliente) this.cliente = { ...cliente }
    this.cdr.detectChanges();
  }


  enviar(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.cliente.clienteId !== null ? this.editar() : this.crear()
    this.nuevo()
  }

  crear() {
    this.apiService.crearCliente(this.cliente).subscribe({
      next: (respuesta) => {
        this.abrir = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Cliente registrado con exito')
      },
      error: (err) => {
        this.abrir = false;
        this.mostrarMensaje('Error al registrar cliente')
        console.error('Error:', err);
      },
    })
  }

  editar() {
    this.apiService.editarCliente(this.cliente).subscribe({
      next: (respuesta) => {
        this.abrir = false;
        this.listar(this.pagina);
        this.mostrarMensaje('Cliente actualizado con exito')
      },
      error: (err) => {
        this.abrir = false;
        this.mostrarMensaje('Error al actualizar cliente')
        console.error('Error:', err);
      },
    })
  }

  listar(pagina: number) {
    this.pagina = pagina;
    this.apiService.listarCliente(pagina).subscribe({
      next: (respuesta) => {
        this.agregar(respuesta)
        this.clientes = respuesta;
        this.datos = this.generarDatos(respuesta)
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  eliminar() {
    this.apiService.eliminarCliente(this.cliente.clienteId!).subscribe({
      next: (respuesta) => {
        this.listar(this.pagina)
      },
      error: (err) => {
        this.mostrarMensaje('Error al eliminar cliente')
        console.error('Error:', err);
      },
    })
  }

  generarDatos(clientes: ClienteDto[]) {
    const datos = clientes.map(cliente => [
      cliente.clienteId!.toString(),
      cliente.nombre,
      cliente.genero,
      cliente.edad!.toString(),
      cliente.identificacion,
      cliente.direccion,
      cliente.telefono,
      cliente.contrasena,
      cliente.estado ? 'Activo' : 'Inactivo',
      'acciones'
    ]);
    return datos;
  }

  agregar(nuevos: ClienteDto[]) {
    const idsExistentes = new Set(this.registros.map(c => c.clienteId));
    const filtrados = nuevos.filter(c => !idsExistentes.has(c.clienteId));
    this.registros = [...this.registros, ...filtrados];
  }

  buscar(texto: any) {
    const termino = texto.toLowerCase().trim();
    let clientes = this.registros.filter(obj =>
      Object.values(obj).some(valor =>
        String(valor).toLowerCase().includes(termino)
      )
    );
    this.datos = this.generarDatos([...clientes])
  }

  cambiarPagina(pagina: any) {
    this.clientes = [];
    let validacion = pagina - 1;
    this.listar(validacion);
  }

  abrirModal() {
    this.abrir = true;
  }

  cerrarModal() {
    this.abrir = false;
  }

  abrirMensaje(idCliente: any) {
    this.mostrar = true;
    this.btnCancelar = true;
    this.cargar(idCliente)
    this.mensaje = `¿Elminar a ${this.cliente.nombre}?`
  }

  mostrarMensaje(mensaje: string) {
    this.mostrar = true;
    this.btnCancelar = false;
    this.mensaje = mensaje
  }

  cerrarMensaje(accion: any) {
    this.mostrar = false;
    accion === 'cerrar' ? this.mostrar : this.eliminar();
  }
}
