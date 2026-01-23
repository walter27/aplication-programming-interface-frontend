import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ClienteDto, RespuestaDto } from '../interfaces/interface.dto';
import { catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class Api {

  private clienteUrl: string = `${environment.baseUrl}/clientes`;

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

  errorHandler(error: HttpErrorResponse) {
    return throwError(() => error);
  }
}
