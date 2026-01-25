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
    id: number | null;
    numeroCuenta: string;
    tipoCuenta: string;
    saldoInicial: number | null;
    estado: boolean;
    idCliente: number | null;
}

export interface RespuestaDto {
    codigo: number;
    mensaje: string;
    objeto: any;
}

export interface MovimientoDto {
    id: number | null;
    fecha: string;
    tipoMovimiento: string;
    valor: number | null;
    saldo: number | null;
    idCuenta: number | null;
}

export interface ReporteDto {
    fecha: string;
    cliente: string;
    numeroCuenta: string;
    tipo: string;
    saldoInicial: number | null;
    estado: boolean;
    movimiento: string;
    saldoDisponible: number | null
}