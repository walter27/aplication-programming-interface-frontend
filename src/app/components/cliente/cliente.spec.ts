import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Cliente } from './cliente';
import { Api } from '../../services/api';
import { of } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';
import { ClienteDto } from '../../interfaces/interface.dto';

describe('Cliente Component', () => { 
  let component: Cliente;
  let fixture: ComponentFixture<Cliente>;

  //  DECLARACIONES CORRECTAS
  let apiMock: Partial<jest.Mocked<Api>>;
  let apiService: jest.Mocked<Api>;

  //  DATA MOCK
  const clientesMock: ClienteDto[] = [
    {
      clienteId: 1,
      nombre: 'Juan',
      genero: 'M',
      edad: 30,
      identificacion: '123',
      direccion: 'Dir 1',
      telefono: '099',
      contrasena: '123',
      estado: true
    },
    {
      clienteId: 2,
      nombre: 'Ana',
      genero: 'F',
      edad: 25,
      identificacion: '456',
      direccion: 'Dir 2',
      telefono: '098',
      contrasena: '456',
      estado: false
    }
  ];

  beforeEach(async () => {
    //  MOCK DEL SERVICIO
    apiMock = {
      listarCliente: jest.fn(),
      crearCliente: jest.fn(),
      editarCliente: jest.fn(),
      eliminarCliente: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [Cliente],
      providers: [
        { provide: Api, useValue: apiMock },
        ChangeDetectorRef
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Cliente);
    component = fixture.componentInstance;

    //  INYECCIÓN CORRECTA
    apiService = TestBed.inject(Api) as jest.Mocked<Api>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  //  Creación
  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  //  ngOnInit
  it('ngOnInit debe llamar a listar', () => {
    apiService.listarCliente.mockReturnValue(of([]));
    jest.spyOn(component, 'listar');

    component.ngOnInit();

    expect(component.listar).toHaveBeenCalledWith(0);
  });

  //  listar
  it('listar debe cargar clientes y datos', () => {
    apiService.listarCliente.mockReturnValue(of(clientesMock));

    component.listar(0);

    expect(component.clientes.length).toBe(2);
    expect(component.datos.length).toBe(2);
  });

  //  leer
  it('leer debe abrir formulario y cargar cliente', () => {
    component.clientes = clientesMock;

    component.leer(1);

    expect(component.abrir).toBe(true);
    expect(component.cliente.nombre).toBe('Juan');
  });

  //  enviar → crear
  it('enviar debe llamar crear si clienteId es null', () => {
    const formMock = {
      invalid: false,
      control: { markAllAsTouched: jest.fn() }
    };

    jest.spyOn(component, 'crear');
    component.cliente.clienteId = null;

    component.enviar(formMock);

    expect(component.crear).toHaveBeenCalled();
  });

  //  crear éxito
  it('crear debe listar y mostrar mensaje de éxito', () => {
    apiService.crearCliente.mockReturnValue(of({}));
    apiService.listarCliente.mockReturnValue(of([]));

    component.crear();

    expect(component.abrir).toBe(false);
    expect(component.mostrar).toBe(true);
    expect(component.mensaje).toContain('exito');
  });

  //  editar éxito
  it('editar debe actualizar cliente', () => {
    component.cliente.clienteId = 1;
    apiService.editarCliente.mockReturnValue(of({}));
    apiService.listarCliente.mockReturnValue(of([]));

    component.editar();

    expect(component.abrir).toBe(false);
    expect(component.mensaje).toContain('actualizado');
  });

  //  buscar
  it('buscar debe filtrar registros', () => {
    component.registros = clientesMock;

    component.buscar('juan');

    expect(component.datos.length).toBe(1);
    expect(component.datos[0][1]).toBe('Juan');
  });

  //  abrirMensaje
  it('abrirMensaje debe configurar modal', () => {
    component.clientes = clientesMock;

    component.abrirMensaje(1);

    expect(component.mostrar).toBe(true);
    expect(component.btnCancelar).toBe(true);
    expect(component.mensaje).toContain('Juan');
  });

  //  cerrarMensaje → eliminar
  it('cerrarMensaje debe eliminar si acción no es cerrar', () => {
    jest.spyOn(component, 'eliminar');

    component.cerrarMensaje('aceptar');

    expect(component.eliminar).toHaveBeenCalled();
  });
});
