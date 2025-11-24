import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-telecomunicaciones',
  standalone: true,
  templateUrl: './telecomunicaciones.html',
  styleUrl: './telecomunicaciones.css',
  imports: [ RouterLink, RouterOutlet],
})
export class Telecomunicaciones {

}
