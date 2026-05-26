import { Curso } from './models/curso';

export const calcularCreditos = (cursos: Curso[]): number =>
  cursos.reduce((acc, c) => acc + c.creditos, 0);
