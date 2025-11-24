import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Telecomunicaciones } from './components/telecomunicaciones/telecomunicaciones';
import { FibraOptica } from './components/telecomunicaciones/temas/fibra-optica/fibra-optica';
import { Microondas } from './components/telecomunicaciones/temas/microondas/microondas';
import { RedesMoviles } from './components/telecomunicaciones/temas/redes-moviles/redes-moviles';
import { Satelite } from './components/telecomunicaciones/temas/satelite/satelite';
import { RadioEnlace } from './components/telecomunicaciones/temas/radio-enlace/radio-enlace';
import { Iot } from './components/telecomunicaciones/temas/iot/iot';
import { Articulos } from './components/articulos/articulos';
import { MasInformacion } from './components/mas-informacion/mas-informacion';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
  // Rutas principales
  { path: '', component: Inicio },
  { path: 'telecomunicaciones', component: Telecomunicaciones },
  { path: 'articulos', component: Articulos },
  { path: 'mas-informacion', component: MasInformacion },
  { path: 'contacto', component: Contacto },

  // Subrutas de Telecomunicaciones
  { path: 'telecomunicaciones/fibra-optica', component: FibraOptica },
  { path: 'telecomunicaciones/microondas', component: Microondas },
  { path: 'telecomunicaciones/redes-moviles', component: RedesMoviles },
  { path: 'telecomunicaciones/satelite', component: Satelite },
  { path: 'telecomunicaciones/radio-enlace', component: RadioEnlace },
  { path: 'telecomunicaciones/iot', component: Iot },

  // Ruta comodín para evitar errores
  { path: '**', redirectTo: '' }
];
