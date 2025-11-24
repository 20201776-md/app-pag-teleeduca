import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive], // ⚠ IMPORTANTE
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {}
