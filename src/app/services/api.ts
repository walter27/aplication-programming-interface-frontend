import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClienteDto, CuentaDto, MovimientoDto, RespuestaDto } from '../interfaces/interface.dto';
import { catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private clienteUrl: string = `${environment.baseUrl}/clientes`;
  private cuentaUrl: string = `${environment.baseUrl}/cuentas`;
  private movimienttoUrl: string = `${environment.baseUrl}/movimientos`;


  constructor(private http: HttpClient) { }

  crearCliente(clienteDto: ClienteDto) {
    return this.http.post<RespuestaDto>(`${this.clienteUrl}/crear`, clienteDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  listarCliente(pagina: number) {
    return this.http.get<RespuestaDto>(`${this.clienteUrl}/listar/${pagina}/${5}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto;
      }),
      catchError(this.errorHandler));
  }

  editarCliente(clienteDto: ClienteDto) {
    return this.http.put<RespuestaDto>(`${this.clienteUrl}/actualizar`, clienteDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  eliminarCliente(idCliente: number) {
    return this.http.delete<RespuestaDto>(`${this.clienteUrl}/eliminar/${idCliente}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  buscarCliente(idCliente: number) {
    return this.http.get<RespuestaDto>(`${this.clienteUrl}/buscar/${idCliente}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  crearCuenta(cuentaDto: CuentaDto) {
    return this.http.post<RespuestaDto>(`${this.cuentaUrl}/crear`, cuentaDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  editarCuenta(cuentaDto: CuentaDto) {
    return this.http.put<RespuestaDto>(`${this.cuentaUrl}/actualizar`, cuentaDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  listarCuenta(pagina: number) {
    return this.http.get<RespuestaDto>(`${this.cuentaUrl}/listar/${pagina}/${5}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto;
      }),
      catchError(this.errorHandler));
  }

  eliminarCuenta(idCuenta: number) {
    return this.http.delete<RespuestaDto>(`${this.cuentaUrl}/eliminar/${idCuenta}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  buscarCuenta(idCuenta: number) {
    return this.http.get<RespuestaDto>(`${this.cuentaUrl}/buscar/${idCuenta}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  crearMovimiento(movimientoDto: MovimientoDto) {
    return this.http.post<RespuestaDto>(`${this.movimienttoUrl}/crear`, movimientoDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  editarMovimiento(movimientoDto: MovimientoDto) {
    return this.http.put<RespuestaDto>(`${this.movimienttoUrl}/actualizar`, movimientoDto).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  listarMovimiento(pagina: number) {
    return this.http.get<RespuestaDto>(`${this.movimienttoUrl}/listar/${pagina}/${5}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto;
      }),
      catchError(this.errorHandler));
  }

  eliminarMovimiento(idMovimiento: number) {
    return this.http.delete<RespuestaDto>(`${this.movimienttoUrl}/eliminar/${idMovimiento}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  buscarMovimiento(idCuenta: number) {
    return this.http.get<RespuestaDto>(`${this.movimienttoUrl}/buscar/${idCuenta}`).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }

  generarReporte(fechaInicio: string, fechaFin: string, tipo: string) {
    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);
    return this.http.get<RespuestaDto>(`${this.movimienttoUrl}/${tipo}`, { params }).pipe(
      map((respuesta: RespuestaDto) => {
        return respuesta.objeto
      }),
      catchError(this.errorHandler));
  }
  errorHandler(error: HttpErrorResponse) {
    return throwError(() => error);
  }
}
