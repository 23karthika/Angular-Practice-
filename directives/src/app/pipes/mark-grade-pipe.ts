import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'markGrade'
})
export class MarkGradePipe implements PipeTransform {

  transform(mark: number): string{
    if(mark >= 90){
      return '🏆 A+';
    }
    if(mark >= 75){
      return '⭐ A';
    }
    if(mark >= 60){
      return '✅ B';
    }
    if(mark >= 50){
      return '👍 C';
    }
    return '❌ Fail';
  }
}
