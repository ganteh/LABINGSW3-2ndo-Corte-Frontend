import { Routes } from '@angular/router';
import { ProductosComponent } from './productos/listarProductos/productos.component';
import { FormCrearProductoComponent } from './productos/crearProductos/form.component';
import { FormActualizarProductoComponent } from './productos/actualizarProductos/form-actualizar.component';
import { CategoriasComponent } from './categorias/listarCategorias/categorias.component';
import { OfertasComponent } from './ofertas/ofertas.component';
import { CuponesComponent } from './cupones/cupones.component';
import { AyudaComponent } from './ayuda/ayuda.component';

export const routes: Routes = [
    {path: '', redirectTo: '/categorias', pathMatch: 'full'},
    {path: 'categorias', component: CategoriasComponent},
    {path: 'ofertas', component: OfertasComponent},
    {path: 'cupones', component: CuponesComponent},
    {path: 'ayuda', component: AyudaComponent},
    {path: 'productos/listarProductos', component: ProductosComponent},
    {path: 'productos/crear', component: FormCrearProductoComponent},
    {path: 'productos/actualizar/:id', component: FormActualizarProductoComponent }
];

