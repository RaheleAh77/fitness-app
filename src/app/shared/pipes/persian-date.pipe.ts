import { Pipe, PipeTransform } from '@angular/core';
import moment from 'jalali-moment';

@Pipe({
  standalone: false,
  name: 'persianDate',
})
export class PersianDatePipe implements PipeTransform {
  transform(
    value: Date | string | { seconds: number; nanoseconds: number }
  ): string {
    if (!value) {
      return '';
    }

    let date: Date;

    if (
      typeof value === 'object' &&
      'seconds' in value &&
      'nanoseconds' in value
    ) {
      const milliseconds = value.seconds * 1000 + value.nanoseconds / 1_000_000;
      date = new Date(milliseconds);
    }
    else if (value instanceof Date) {
      date = value;
    }
    else {
      date = new Date(value);
    }

    if (Number.isNaN(date.getTime())) {
      return 'Invalid Date';
    }

    const persianDate = moment(date).locale('fa').format('YYYY/MM/DD');
    return persianDate;
  }
}
