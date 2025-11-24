import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-satelite',
  standalone: true,
  imports: [RouterLink], // 👈 Recomendación: poner arriba
  templateUrl: './satelite.html',
  styleUrl: './satelite.css',
})
export class Satelite {

}
