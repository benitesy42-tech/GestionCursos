import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CursoService } from '../../services/curso';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-agregar-curso',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './agregar-curso.html',
  styleUrl: './agregar-curso.css',
})
export class AgregarCursoComponent {
  nuevoCurso: Curso = { id: Date.now(), nombre: '', profesor: '', creditos: 0 };

  constructor(private cursoService: CursoService, private router: Router) {}

  agregarCurso() {
    if (this.nuevoCurso.creditos < 0) {
      this.nuevoCurso.creditos = 0;
    }
    this.cursoService.addCurso(this.nuevoCurso);
    this.router.navigate(['/']);
  }
}
