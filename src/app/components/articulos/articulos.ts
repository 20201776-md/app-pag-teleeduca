import { Component } from '@angular/core';
import { Input } from '@angular/core';

export interface Articulo {
  titulo: string;
  autor: string;
  resumen: string;   // Breve descripción del artículo
  fecha?: string;    // Fecha de publicación
  enlace: string;    // URL del artículo oficial
  tema: string;      // Fibra óptica, Microondas, Redes móviles, Satélites, IoT, Radioenlaces
}

@Component({
  selector: 'app-articulos',
  imports: [],
  templateUrl: './articulos.html',
  styleUrls: ['./articulos.css'],
})
export class Articulos {
  @Input() articulos: Articulo[] = [];

  // Lista de temas fijos
  temas: string[] = ['Fibra óptica','Microondas','Redes móviles','Satélites','IoT','Radioenlaces'];

  // Devuelve los artículos filtrados por tema
  getArticulosPorTema(tema: string): Articulo[] {
    return this.articulos.filter(a => a.tema === tema);
  }

}

