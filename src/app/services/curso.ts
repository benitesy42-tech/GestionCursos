import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';

@Injectable({
  providedIn: 'root',
})
export class CursoService {
  private cursos: Curso[] = [
    { id: 1, nombre: 'Angular Avanzado', profesor: 'Ing. Valarezo', creditos: 5 },
    { id: 2, nombre: 'Bases de Datos II', profesor: 'Dra. Rivera', creditos: 4 },
    { id: 3, nombre: 'Redes y Seguridad', profesor: 'MSc. Paredes', creditos: 3 },
  ];

  getCursos(): Curso[] {
    return this.cursos;
  }

  getCurso(id: number): Curso | undefined {
    return this.cursos.find(c => c.id === id);
  }

  addCurso(curso: Curso): void {
    this.cursos.push(curso);
  }
}
