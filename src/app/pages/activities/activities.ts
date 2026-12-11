import { Component } from '@angular/core';
import { IconButton } from '../../components/icon-button/icon-button';

@Component({
  imports: [IconButton],
  selector: 'app-activities',
  styleUrl: './activities.scss',
  templateUrl: './activities.html',
})
export class Activities {
  calendarDays = [
    { day: 30, muted: true },
    { day: 1, muted: false },
    { day: 2, muted: false },
    { day: 3, muted: false },
    { day: 4, muted: false },
    { day: 5, muted: false },
    { day: 6, muted: false },
    { day: 7, muted: false, selected: true },
    { day: 8, muted: false },
    { day: 9, muted: false },
    { day: 10, muted: false },
    { day: 11, muted: false },
    { day: 12, muted: false },
    { day: 13, muted: false },
    { day: 14, muted: false },
    { day: 15, muted: false },
    { day: 16, muted: false },
    { day: 17, muted: false },
    { day: 18, muted: false },
    { day: 19, muted: false },
    { day: 20, muted: false },
    { day: 21, muted: false },
    { day: 22, muted: false },
    { day: 23, muted: false },
    { day: 24, muted: false },
    { day: 25, muted: false },
    { day: 26, muted: false },
    { day: 27, muted: false },
    { day: 28, muted: false },
    { day: 29, muted: false },
    { day: 30, muted: false },
    { day: 31, muted: false },
    { day: 1, muted: true },
    { day: 2, muted: true },
    { day: 3, muted: true },
  ];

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

  previousDay(): void {
    console.log('Día anterior');
  }

  nextDay(): void {
    console.log('Día siguiente');
  }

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