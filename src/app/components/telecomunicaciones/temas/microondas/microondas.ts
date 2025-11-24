import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-microondas',       // opcional si solo se usa por ruta
  standalone: true,                 // ➤ importante
  templateUrl: './microondas.html',
  styleUrls: ['./microondas.css'],  // ➤ plural
  imports: [RouterLink],             
})
export class Microondas {}
