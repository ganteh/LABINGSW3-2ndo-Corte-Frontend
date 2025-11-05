import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Categoria } from '../modelos/categoria';
import { categoriaService } from '../servicios/categoria.service';
import { Producto } from '../../productos/modelos/producto';
import { ProductoService } from '../../productos/servicios/producto.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.css'
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  productos: Producto[] = [];
  categoriaSeleccionada: number | null = null;

  constructor(
    private categoriaService: categoriaService,
    private productoService: ProductoService
  ) { }

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarProductos();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;
        console.log('Categorías cargadas:', categorias);
      },
      error: (err) => {
        console.error('Error al cargar categorías:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudieron cargar las categorías',
          confirmButtonColor: '#333'
        });
      }
    });
  }

  cargarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (productos) => {
        this.productos = productos;
        console.log('Productos cargados:', productos);
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudieron cargar los productos',
          confirmButtonColor: '#333'
        });
      }
    });
  }

  filtrarPorCategoria(idCategoria: number): void {
    this.categoriaSeleccionada = idCategoria;
    this.productoService.getProductosByCategoria(idCategoria).subscribe({
      next: (productos: Producto[]) => {
        this.productos = productos;
        console.log('Productos filtrados por categoría:', productos);
      },
      error: (err: any) => {
        console.error('Error al filtrar productos:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudieron filtrar los productos',
          confirmButtonColor: '#333'
        });
      }
    });
  }

  mostrarTodos(): void {
    this.categoriaSeleccionada = null;
    this.cargarProductos();
  }

  getCategoryName(idCategoria: number): string {
    const categorias: { [key: number]: string } = {
      1: 'Cortes Clásicos',
      2: 'Cortes Modernos',
      3: 'Tratamientos'
    };
    return categorias[idCategoria] || 'Sin categoría';
  }
}
