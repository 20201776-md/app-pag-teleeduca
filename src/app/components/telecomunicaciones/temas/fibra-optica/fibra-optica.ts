import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-fibra-optica',
  standalone: true,
  imports: [RouterLink], // 👈 Recomendación: poner arriba
  templateUrl: './fibra-optica.html',
  styleUrls: ['./fibra-optica.css']     // 👈 Corregido (plural)
})
export class FibraOptica {}


