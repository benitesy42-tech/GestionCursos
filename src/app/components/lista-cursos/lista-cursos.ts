import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Curso } from '../../models/curso';
import { CursoService } from '../../services/curso';
import { calcularCreditos } from '../../utils';
import { MayusculasInvertidasPipe } from '../../pipes/mayusculas-invertidas-pipe';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [CommonModule, RouterModule, MayusculasInvertidasPipe],
  templateUrl: './lista-cursos.html',
  styleUrl: './lista-cursos.css',
})
export class ListaCursos implements OnInit {
  cursos: Curso[] = [];
  totalCreditos: number = 0;

  constructor(private cursoService: CursoService) {}

  ngOnInit(): void {
    this.cursos = this.cursoService.getCursos();
    this.totalCreditos = calcularCreditos(this.cursos);
  }
}
