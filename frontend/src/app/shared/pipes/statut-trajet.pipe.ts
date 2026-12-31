import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statutTrajet',
  standalone: true
})
export class StatutTrajetPipe implements PipeTransform {
  transform(statut: string): string {
    return statut;
  }
}
