import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-radio-enlace',
  standalone: true,
  imports: [RouterLink], // 👈 Recomendación: poner arriba
  templateUrl: './radio-enlace.html',
  styleUrls: ['./radio-enlace.css'],
})
export class RadioEnlace {
}
