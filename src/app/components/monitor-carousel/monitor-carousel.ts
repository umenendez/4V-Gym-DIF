import { Component, input, output } from '@angular/core';
import { Monitor } from "../../models/monitor.model";
import { MonitorCard } from '../monitor-card/monitor-card';

@Component({
  imports: [MonitorCard],
  selector: 'app-monitor-carousel',
  styleUrl: './monitor-carousel.scss',
  templateUrl: './monitor-carousel.html',
})
export class MonitorCarousel {
  monitors = input<Monitor[]>([]);

  editMonitor = output<Monitor>();
  deleteMonitor = output<Monitor>();

  currentIndex = 0;

  previous(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  next(): void {
    if (this.currentIndex < this.monitors().length - 1) {
      this.currentIndex++;
    }
  }
}