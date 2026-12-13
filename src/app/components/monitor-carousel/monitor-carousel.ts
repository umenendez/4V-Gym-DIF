import { Component, input, output } from '@angular/core';
import { Monitor } from '../../models/monitor.model';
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

  visibleCount = 3;
  startIndex = 0;

  get start(): number {
    const maxStart = Math.max(0, this.monitors().length - this.visibleCount);
    return Math.min(this.startIndex, maxStart);
  }

  get visibleMonitors(): Monitor[] {
    return this.monitors().slice(this.start, this.start + this.visibleCount);
  }

  get canGoPrevious(): boolean {
    return this.start > 0;
  }

  get canGoNext(): boolean {
    return this.start + this.visibleCount < this.monitors().length;
  }

  previous(): void {
    if (this.canGoPrevious) {
      this.startIndex = this.start - 1;
    }
  }

  next(): void {
    if (this.canGoNext) {
      this.startIndex = this.start + 1;
    }
  }
}