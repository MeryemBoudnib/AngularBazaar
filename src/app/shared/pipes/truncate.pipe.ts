import { Pipe, PipeTransform } from '@angular/core';

// AVANCÉ : Pipe personnalisé pour tronquer un texte trop long
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 25, ellipsis: string = '...'): string {
    if (!value || value.length <= limit) {
      return value;
    }
    return value.substring(0, limit) + ellipsis;
  }
}