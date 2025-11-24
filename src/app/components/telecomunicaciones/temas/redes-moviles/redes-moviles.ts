import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // 👈 Recomendación: poner arriba

@Component({
  selector: 'app-redes-moviles',
  standalone: true,                 // ➤ importante
  imports: [RouterLink],
  templateUrl: './redes-moviles.html',
  styleUrls: ['./redes-moviles.css'],  // ➤ plural
})
export class RedesMoviles {

}

