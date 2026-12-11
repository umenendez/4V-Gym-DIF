import { Component, signal } from '@angular/core';
import { IconButton } from '../../components/icon-button/icon-button';
import { ActivityForm } from '../../components/activity-form/activity-form';
import { Popup } from '../../components/popup/popup';

@Component({
  imports: [IconButton, ActivityForm, Popup],
  selector: 'app-activities',
  styleUrl: './activities.scss',
  templateUrl: './activities.html',
})
export class Activities {

  showActivityPopup = signal(false);
selectedTimeSlot: number | null = null;

openActivityPopup(index: number): void {
  this.selectedTimeSlot = index;
  this.showActivityPopup.set(true);
}

closeActivityPopup(): void {
  this.showActivityPopup.set(false);
  this.selectedTimeSlot = null;
}

saveActivity(): void {
  console.log('Guardar actividad en la franja:', this.selectedTimeSlot);
  this.closeActivityPopup();
}

  selectedDate = signal(new Date(2026, 11, 11));

displayedMonth = signal(new Date(2026, 11, 1));

  weekdays = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

  get monthLabel(): string {
    return this.displayedMonth().toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });
  }

  get dateLabel(): string {
    return this.selectedDate().toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  get calendarDays(): {
    date: Date;
    day: number;
    muted: boolean;
    selected: boolean;
  }[] {
    const month = this.displayedMonth();
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);

    const startDate = new Date(firstDay);
    startDate.setDate(firstDay.getDate() - firstDay.getDay());

    const days = [];

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      days.push({
        date,
        day: date.getDate(),
        muted: date.getMonth() !== month.getMonth(),
        selected: this.isSameDay(date, this.selectedDate()),
      });
    }

    return days;
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate()
      && date1.getMonth() === date2.getMonth()
      && date1.getFullYear() === date2.getFullYear();
  }

  selectDate(date: Date): void {
    this.selectedDate.set(new Date(date));

    this.displayedMonth.set(
      new Date(date.getFullYear(), date.getMonth(), 1)
    );
  }

  previousMonth(): void {
    const month = this.displayedMonth();

    this.displayedMonth.set(
      new Date(month.getFullYear(), month.getMonth() - 1, 1)
    );
  }

  nextMonth(): void {
    const month = this.displayedMonth();

    this.displayedMonth.set(
      new Date(month.getFullYear(), month.getMonth() + 1, 1)
    );
  }

  previousDay(): void {
    const date = new Date(this.selectedDate());
    date.setDate(date.getDate() - 1);
    this.selectDate(date);
  }

  nextDay(): void {
    const date = new Date(this.selectedDate());
    date.setDate(date.getDate() + 1);
    this.selectDate(date);
  }

  // Conservamos los horarios y sus datos de prueba.
  timeSlots = [
    {
      start: '10:00',
      end: '11:30',
      occupied: true,
      monitors: ['Miguel Goyena'],
      activity: '🚴',
    },
    {
      start: '13:30',
      end: '15:00',
      occupied: false,
      monitors: [],
      activity: '',
    },
    {
      start: '17:30',
      end: '19:00',
      occupied: true,
      monitors: ['Miguel Goyena', 'Lucía Rodríguez'],
      activity: '🧘',
    },
  ];

  addActivity(): void {
    console.log('Añadir actividad');
  }

  editActivity(): void {
    console.log('Editar actividad');
  }

  deleteActivity(): void {
    console.log('Eliminar actividad');
  }
}