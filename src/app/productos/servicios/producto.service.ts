import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Producto } from '../modelos/producto';
import { catchError, Observable, throwError } from 'rxjs';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private httpHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });
  private urlEndPoint: string = 'http://localhost:5000/api/productos';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<Producto[]> {
    console.log("Listando productos desde el servicio");
    return this.http.get<Producto[]>(this.urlEndPoint).pipe(
      catchError(this.handleError)
    );
  }

  getProductosByCategoria(idCategoria: number): Observable<Producto[]> {
    console.log("Listando productos por categoría desde el servicio");
    return this.http.get<Producto[]>(`${this.urlEndPoint}/categoria/${idCategoria}`).pipe(
      catchError(this.handleError)
    );
  }

  create(producto: Producto): Observable<Producto> {
    console.log("Creando producto desde el servicio");
    return this.http.post<Producto>(this.urlEndPoint, producto, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  update(producto: Producto): Observable<Producto> {
    console.log("Actualizando producto desde el servicio", producto);
    return this.http.put<Producto>(`${this.urlEndPoint}/${producto.id}`, producto, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  deleteProducto(id: number): Observable<void> {
    console.log("Eliminando producto desde el servicio");
    return this.http.delete<void>(`${this.urlEndPoint}/${id}`, { headers: this.httpHeaders }).pipe(
      catchError(this.handleError)
    );
  }

  getProductoById(id: number): Observable<Producto> {
    console.log("Obteniendo producto con ID:", id);
    return this.http.get<Producto>(`${this.urlEndPoint}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let mensajeError = 'Ocurrió un error inesperado.';
    
    console.error('Error completo:', error);
    
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      mensajeError = `Error: ${error.error.message}`;
      console.error('Error del cliente:', error.error.message);
    } else {
      // Error del lado del servidor
      if (error.status === 400) {
        mensajeError = error.error?.mensaje || error.error?.message || 'Datos inválidos. Verifica que todos los campos sean correctos.';
      } else if (error.status === 404) {
        mensajeError = error.error?.mensaje || error.error?.message || 'Recurso no encontrado.';
      } else if (error.status === 500) {
        mensajeError = 'Error en el servidor. Posiblemente la imagen es muy grande o hay un problema con la base de datos.';
        console.error('Error 500 - Detalles:', error.error);
      } else if (error.status === 0) {
        mensajeError = 'No se puede conectar con el servidor. Asegúrate de que el backend esté ejecutándose en http://localhost:5000';
      } else {
        mensajeError = `Error del servidor (${error.status}): ${error.message}`;
      }
      
      console.error(`Error HTTP ${error.status}:`, error.error || error.message);
    }

    Swal.fire({
      icon: 'error',
      title: '¡Error!',
      text: mensajeError,
      confirmButtonText: 'Cerrar'
    });

    return throwError(() => new Error(mensajeError));
  }
}
