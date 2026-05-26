import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mayusculasInvertidas',
  standalone: true,
})
export class MayusculasInvertidasPipe implements PipeTransform {
  transform(value: string): string {
    return value.split('').reverse().join('').toUpperCase();
  }
}
