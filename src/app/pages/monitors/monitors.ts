import { Component, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Monitor } from '../../models/monitor.model';
import { MonitorService } from '../../services/monitor-service';
import { ActivityService } from '../../services/activity-service';
import { MonitorSearch } from '../../components/monitor-search/monitor-search';
import { MonitorCarousel } from '../../components/monitor-carousel/monitor-carousel';
import { IconButton } from '../../components/icon-button/icon-button';
import { Popup } from '../../components/popup/popup';
import { MonitorForm } from '../../components/monitor-form/monitor-form';

@Component({
  imports: [MonitorSearch, MonitorCarousel, IconButton, Popup, MonitorForm],
  selector: 'app-monitors',
  styleUrl: './monitors.scss',
  templateUrl: './monitors.html',
})
export class Monitors {
  searchText = signal('');
  filteredMonitors = signal<Monitor[]>([]);

  showPopup = signal(false);
  editingMonitor = signal<Monitor | null>(null);

  private allMonitors: Monitor[] = [];
  private subscriptionUpdate: Subscription | null = null;

  constructor(
    private monitorService: MonitorService,
    private activityService: ActivityService
  ) {}

  ngOnInit() {
    this.loadMonitors();
    this.subscriptionUpdate = this.monitorService.changesOnMonitors.subscribe(() => {
      this.loadMonitors();
    });
  }

  ngOnDestroy() {
    this.subscriptionUpdate!.unsubscribe();
  }

  loadMonitors() {
    this.monitorService.getMonitors().subscribe(response => {
      this.allMonitors = response;
      this.applyFilter();
    });
  }

  onSearch(text: string) {
    this.searchText.set(text);
    this.applyFilter();
  }

  private applyFilter() {
    const text = this.searchText().trim().toLowerCase();
    this.filteredMonitors.set(
      this.allMonitors.filter(monitor => monitor.name.toLowerCase().includes(text))
    );
  }

  openCreatePopup() {
    this.editingMonitor.set(null);
    this.showPopup.set(true);
  }

  openEditPopup(monitor: Monitor) {
    this.editingMonitor.set(monitor);
    this.showPopup.set(true);
  }

  closePopup() {
    this.showPopup.set(false);
    this.editingMonitor.set(null);
  }

  saveMonitor(monitor: Monitor) {
    const editing = this.editingMonitor();

    const request = editing
      ? this.monitorService.updateMonitor(editing.id!, monitor)
      : this.monitorService.addMonitor(monitor);

    request.subscribe(() => {
      this.monitorService.notifyUpdateMonitors(null);
      this.closePopup();
    });
  }

  deleteMonitor(monitor: Monitor) {
    if (this.activityService.hasActivitiesWithMonitor(monitor.id!)) {
      alert('No se puede borrar a ' + monitor.name + ' porque tiene actividades asignadas.');
      return;
    }

    this.monitorService.deleteMonitor(monitor.id!).subscribe(() => {
      this.monitorService.notifyUpdateMonitors(null);
    });
  }
}