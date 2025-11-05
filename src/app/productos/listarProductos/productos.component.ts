import { Component } from '@angular/core';
import { Producto } from '../modelos/producto';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductoService } from '../servicios/producto.service';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterLink, HttpClientModule, SweetAlert2Module],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

  productos: Producto[] = [];

  constructor(private objProductoService: ProductoService, private router: Router) { }

  ngOnInit(): void {
    this.objProductoService.getProductos().subscribe(
      productos => {
        console.log("listando productos");
        this.productos = productos;
      }
    );
  }

  getCategoryName(idCategoria: number): string {
    const categories: {[key: number]: string} = {
      1: 'Bronce',
      2: 'Plata',
      3: 'Oro'
    };
    return categories[idCategoria] || 'Sin categoría';
  }

  editarProducto(id: number): void {
    this.router.navigate(['/productos/actualizar', id]);
  }

  eliminarProducto(id: number): void {
    Swal.fire({
      title: '¿Desea eliminar este servicio?',
      text: "Esta acción no se puede revertir",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      background: '#fff',
      customClass: {
        popup: 'swal-custom'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.objProductoService.deleteProducto(id).subscribe(() => {
          this.productos = this.productos.filter(producto => producto.id !== id);
          Swal.fire({
            icon: 'success',
            title: '¡Eliminado!',
            text: 'El servicio ha sido eliminado exitosamente',
            confirmButtonText: 'Aceptar',
            timer: 2000,
            timerProgressBar: true
          });
        });
      }
      else {
        console.log("Eliminación cancelada");
      }
    });
  }

}
