import { Component, input, output } from '@angular/core';
import { Activity } from '../../models/activity.model';
import { Avatar } from '../avatar/avatar';
import { IconButton } from '../icon-button/icon-button';

@Component({
  selector: 'app-activity-slot',
  imports: [Avatar, IconButton],
  templateUrl: './activity-slot.html',
  styleUrl: './activity-slot.scss',
})
export class ActivitySlot {
  // Con actividad = bloque ocupado; null = bloque libre
  activity = input<Activity | null>(null);

  addClicked = output<void>();
  editClicked = output<void>();
  deleteClicked = output<void>();

  get symbol(): string {
    const activity = this.activity();

    if (activity === null) {
      return '';
    }
    if (activity.activity_type.name === 'Spinning') {
      return '🚴';
    }
    if (activity.activity_type.name === 'BodyPump') {
      return '🏋️';
    }
    return '🧘';
  }
}