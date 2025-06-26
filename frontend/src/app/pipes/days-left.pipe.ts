import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'daysLeft',
  standalone:true,
})
export class DaysLeftPipe implements PipeTransform {
  transform(deadline: string | Date): string {
    const today = new Date();
    const endDate = new Date(deadline);
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ?  `Осталось ${diffDays} ${diffDays === 1 ? 'день' : diffDays < 5 ? 'дня' : 'дней'}` : `Дедлайн прошёл ${Math.abs(diffDays)} дней назад`;
  }
}
