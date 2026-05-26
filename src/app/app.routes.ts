import { Routes } from '@angular/router';
import { ListaCursos } from './components/lista-cursos/lista-cursos';
import { DetalleCursoComponent } from './components/detalle-curso/detalle-curso';
import { AgregarCursoComponent } from './components/agregar-curso/agregar-curso';

export const routes: Routes = [
  { path: '', component: ListaCursos },
  { path: 'curso/:id', component: DetalleCursoComponent },
  { path: 'agregar', component: AgregarCursoComponent },
  { path: '**', redirectTo: '' }
];
