import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Buscador } from '../../shared/buscador/buscador';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClienteDto } from '../../interfaces/interface.dto';
import { Api } from '../../services/api';
import { Tabla } from '../../shared/table/table';

@Component({
  standalone: true,
  selector: 'app-cliente',
  imports: [Buscador, Tabla, CommonModule, FormsModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente implements OnInit {


  pagina = 0;
  abrir = false;
  cliente: ClienteDto;
  cabeceras: string[] = [];
  datos: string[][] = [];
  clientes: ClienteDto[] = []

  constructor(
    private apiService: Api,
    private cdr: ChangeDetectorRef
  ) {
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

    this.cabeceras = ['Id', 'Nombre', 'Genero', 'Edad', 'Identificacion', 'Dirección', 'Télefono', 'Contrasena', 'Estado', 'Acciones']
  }

  ngOnInit() {
    this.listar(this.pagina)
  }

  leer(idCliente: any) {
    this.abrir = true;
    let id = parseInt(idCliente);
    let cliente = this.clientes.find(cliente => cliente.clienteId === id)
    if (cliente) this.cliente = { ...cliente }
  }


  enviar(form: any) {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.cliente.clienteId !== null ? this.editar() : this.crear()
  }

  crear() {
    this.apiService.crearCliente(this.cliente).subscribe({
      next: (respuesta) => {
        this.abrir = false;
        this.listar(this.pagina);
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  editar() {
    this.apiService.editarCliente(this.cliente).subscribe({
      next: (respuesta) => {
        this.abrir = false;
        this.listar(this.pagina);
      },
      error: (err) => {
        console.error('Error:', err);
      },
    })
  }

  listar(pagina: number) {
    this.pagina = pagina;
    this.apiService.listarCliente(pagina).subscribe({
      next: (respuesta) => {
        this.clientes = respuesta;
        this.datos = this.generarDatos(respuesta)
        this.cdr.detectChanges();
      },
      error: (err) => {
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
}
