import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Monitor } from '../../models/monitor.model';
import { MonitorService } from '../../services/monitor-service';
import { MonitorSearch } from '../../components/monitor-search/monitor-search';
import { MonitorCarousel } from '../../components/monitor-carousel/monitor-carousel';
import { IconButton } from '../../components/icon-button/icon-button';

@Component({
  imports: [MonitorSearch, MonitorCarousel, IconButton],
  selector: 'app-monitors',
  styleUrl: './monitors.scss',
  templateUrl: './monitors.html',
})
export class Monitors implements OnInit, OnDestroy {
  searchText = signal('');
  filteredMonitors = signal<Monitor[]>([]);

  private allMonitors: Monitor[] = [];
  private subscription?: Subscription;

  constructor(private monitorService: MonitorService) {}

  ngOnInit(): void {
    this.loadMonitors();
    this.subscription = this.monitorService.changesOnMonitors.subscribe(() =>
      this.loadMonitors()
    );
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  loadMonitors(): void {
    this.monitorService.getMonitors().subscribe(response => {
      this.allMonitors = response;
      this.applyFilter();
    });
  }

  onSearch(text: string): void {
    this.searchText.set(text);
    this.applyFilter();
  }

  private applyFilter(): void {
    const text = this.searchText().trim().toLowerCase();
    this.filteredMonitors.set(
      this.allMonitors.filter(monitor => monitor.name.toLowerCase().includes(text))
    );
  }
}