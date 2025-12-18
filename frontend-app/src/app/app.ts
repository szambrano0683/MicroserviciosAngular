import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductosService } from './productos.service';
import { CategoriasService } from './categorias.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {

  productos: any[] = [];
  categorias: any[] = [];

  productoNombre = '';
  productoPrecio = '';
  productoCategoriaId: number | null = null;

  categoriaNombre = '';
  busqueda = '';

  constructor(
    private productosService: ProductosService,
    private categoriasService: CategoriasService
  ) {}

  ngOnInit(): void {
    this.recargarTodo();
  }

  recargarTodo() {
    this.cargarProductos();
    this.cargarCategorias();
  }

  // =====================
  // PRODUCTOS
  // =====================
  cargarProductos() {
    this.productosService.obtenerProductos().subscribe(data => {
      this.productos = data;
    });
  }

  crearProducto() {
    if (!this.productoNombre || !this.productoPrecio || !this.productoCategoriaId) {
      alert('Complete todos los campos del producto');
      return;
    }

    this.productosService.agregarProducto({
      nombre: this.productoNombre,
      precio: parseFloat(this.productoPrecio),
      categoria_id: this.productoCategoriaId
    }).subscribe(() => {
      this.productoNombre = '';
      this.productoPrecio = '';
      this.productoCategoriaId = null;
      this.cargarProductos();
    });
  }

  editarProducto(producto: any) {
    const nuevoNombre = prompt('Nuevo nombre:', producto.nombre);
    const nuevoPrecio = prompt('Nuevo precio:', producto.precio);

    if (!nuevoNombre || !nuevoPrecio) return;

    this.productosService.actualizarProducto(producto.id, {
      nombre: nuevoNombre,
      precio: parseFloat(nuevoPrecio),
      categoria_id: producto.categoria_id
    }).subscribe(() => this.cargarProductos());
  }

  eliminarProducto(id: number) {
    if (!confirm('¿Eliminar producto?')) return;
    this.productosService.eliminarProducto(id)
      .subscribe(() => this.cargarProductos());
  }

  productosFiltrados() {
    return this.productos.filter(p =>
      p.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
      p.id.toString().includes(this.busqueda)
    );
  }

  // =====================
  // CATEGORÍAS
  // =====================
  cargarCategorias() {
    this.categoriasService.obtenerCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  crearCategoria() {
    if (!this.categoriaNombre) {
      alert('Ingrese nombre de la categoría');
      return;
    }

    this.categoriasService.agregarCategoria({
      nombre: this.categoriaNombre
    }).subscribe(() => {
      this.categoriaNombre = '';
      this.cargarCategorias();
    });
  }

  editarCategoria(categoria: any) {
    const nuevoNombre = prompt('Nuevo nombre:', categoria.nombre);
    if (!nuevoNombre) return;

    this.categoriasService.actualizarCategoria(categoria.id, {
      nombre: nuevoNombre
    }).subscribe(() => this.cargarCategorias());
  }

  eliminarCategoria(id: number) {
    if (!confirm('¿Eliminar categoría?')) return;
    this.categoriasService.eliminarCategoria(id)
      .subscribe(() => this.cargarCategorias());
  }
}
