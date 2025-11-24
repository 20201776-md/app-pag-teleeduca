import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-iot',
  standalone: true,
  imports: [RouterLink], // 👈 Recomendación: poner arriba
  templateUrl: './iot.html',
  styleUrl: './iot.css',
})
export class Iot {

}


