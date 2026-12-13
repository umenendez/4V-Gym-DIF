import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-calendar',
  imports: [],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
})
export class Calendar {
  selectedDate = input<Date>(new Date());
  dateSelected = output<Date>();

  displayedMonth = signal(new Date());
  weekdays = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  ngOnChanges() {
    const date = this.selectedDate();
    this.displayedMonth.set(new Date(date.getFullYear(), date.getMonth(), 1));
  }

  get monthLabel(): string {
    return this.displayedMonth().toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });
  }

  get calendarDays(): { date: Date; day: number; cssClass: string }[] {
    const month = this.displayedMonth();
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);

    const startDate = new Date(firstDay);
    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    const days = [];

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      let cssClass = 'calendar-day';
      if (date.getMonth() !== month.getMonth()) {
        cssClass += ' muted';
      }
      if (this.isSameDay(date, this.selectedDate())) {
        cssClass += ' selected';
      }

      days.push({ date, day: date.getDate(), cssClass });
    }

    return days;
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate()
      && date1.getMonth() === date2.getMonth()
      && date1.getFullYear() === date2.getFullYear();
  }

  selectDate(date: Date) {
    this.dateSelected.emit(new Date(date));
  }

  previousMonth() {
    const month = this.displayedMonth();
    this.displayedMonth.set(new Date(month.getFullYear(), month.getMonth() - 1, 1));
  }

  nextMonth() {
    const month = this.displayedMonth();
    this.displayedMonth.set(new Date(month.getFullYear(), month.getMonth() + 1, 1));
  }
}