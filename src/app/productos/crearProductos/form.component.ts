import { Component } from '@angular/core';
import { Producto } from '../modelos/producto';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductoService } from '../servicios/producto.service';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-crear-producto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormCrearProductoComponent {

  form: FormGroup;
  producto: Producto = new Producto();
  imageInputType: 'url' | 'file' = 'url';
  imageSize: string = '';

  constructor(
    private fb: FormBuilder,
    private objProductoService: ProductoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0)]],
      idCategoria: ['', Validators.required],
      imageUrl: ['', Validators.required]
    });
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    
    if (file) {
      // Validar que sea una imagen
      if (!file.type.startsWith('image/')) {
        Swal.fire({
          icon: 'error',
          title: 'Archivo inválido',
          text: 'Por favor selecciona un archivo de imagen válido',
          confirmButtonText: 'Aceptar'
        });
        return;
      }

      // Validar tamaño (máximo 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB en bytes
      if (file.size > maxSize) {
        Swal.fire({
          icon: 'error',
          title: 'Archivo muy grande',
          text: 'La imagen no debe superar los 5MB',
          confirmButtonText: 'Aceptar'
        });
        return;
      }

      // Mostrar tamaño del archivo
      this.imageSize = this.formatFileSize(file.size);

      // Convertir a Base64
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        this.form.patchValue({
          imageUrl: base64String
        });
        console.log('Imagen convertida a Base64');
      };
      reader.readAsDataURL(file);
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  }

  crear(): void {
    if (this.form.valid) {
      this.producto = this.form.value;
      // Asegurar que idCategoria sea número
      this.producto.idCategoria = Number(this.producto.idCategoria);
      
      console.log('Producto a crear:', this.producto);
      
      this.objProductoService.create(this.producto).subscribe({
        next: (data) => {
          console.log("Producto creado exitosamente:", data);
          Swal.fire({
            icon: 'success',
            title: 'Éxito',
            text: 'Producto creado exitosamente',
            confirmButtonText: 'Aceptar'
          }).then(() => {
            this.router.navigate(['/productos/listarProductos']);
          });
        },
        error: (error) => {
          console.error("Error al crear producto:", error);
          Swal.fire({
            icon: 'error',
            title: 'Error al crear',
            text: error.message || 'No se pudo crear el producto. Verifica la consola para más detalles.',
            confirmButtonText: 'Aceptar'
          });
        }
      });
    } else {
      console.log('Formulario inválido:', this.form.value);
      console.log('Errores:', this.form.errors);
      
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.form.controls).forEach(key => {
        this.form.get(key)?.markAsTouched();
      });
      
      Swal.fire({
        icon: 'warning',
        title: 'Formulario inválido',
        text: 'Por favor completa todos los campos correctamente',
        confirmButtonText: 'Aceptar'
      });
    }
  }

  volver(): void {
    this.router.navigate(['/productos/listarProductos']);
  }

}
