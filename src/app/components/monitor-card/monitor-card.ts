import { Component, input, output } from '@angular/core';
import { Avatar } from '../avatar/avatar';
import { IconButton } from '../icon-button/icon-button';

@Component({
  imports: [Avatar, IconButton],
  selector: 'app-monitor-card',
  styleUrl: './monitor-card.scss',
  templateUrl: './monitor-card.html',
})
export class MonitorCard {
  name = input<string>('');
  photo = input<string>('');
  email = input<string>('');
  phone = input<string>('');

  editClicked = output<void>();
  deleteClicked = output<void>();
}