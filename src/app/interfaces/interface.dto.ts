export interface ClienteDto {
    clienteId: number | null;
    nombre: string;
    genero: string;
    edad: number | null;
    identificacion: string;
    direccion: string;
    telefono: string;
    contrasena: string;
    estado: boolean;
}

export interface CuentaDto {
    id: number;
    numeroCuenta: string;
    tipoCuenta: string;
    saldoIncial: number;
    estado: boolean;
    idCliente: number;
}

export interface RespuestaDto {
    codigo: number;
    mensaje: string;
    objeto: any;
}