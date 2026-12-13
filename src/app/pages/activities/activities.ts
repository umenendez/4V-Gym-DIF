import { Component, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Activity } from '../../models/activity.model';
import { ActivityNew } from '../../models/activity-new.model';
import { ActivityType } from '../../models/activity-type.model';
import { Monitor } from '../../models/monitor.model';
import { ActivityService } from '../../services/activity-service';
import { ActivityTypeService } from '../../services/activity-type-service';
import { MonitorService } from '../../services/monitor-service';
import { Calendar } from '../../components/calendar/calendar';
import { ActivitySlot } from '../../components/activity-slot/activity-slot';
import { ActivityForm } from '../../components/activity-form/activity-form';
import { Popup } from '../../components/popup/popup';

@Component({
  imports: [Calendar, ActivitySlot, ActivityForm, Popup],
  selector: 'app-activities',
  styleUrl: './activities.scss',
  templateUrl: './activities.html',
})
export class Activities {
  selectedDate = signal(new Date());
  activities = signal<Activity[]>([]);
  activityTypes = signal<ActivityType[]>([]);
  monitors = signal<Monitor[]>([]);

  showActivityPopup = signal(false);
  editingActivity = signal<Activity | null>(null);
  formDateStart = signal('');
  formDateEnd = signal('');

  // Los 3 bloques de cada día son siempre fijos
  timeSlots = [
    { start: '10:00', end: '11:30' },
    { start: '13:30', end: '15:00' },
    { start: '17:30', end: '19:00' },
  ];

  private subscriptionUpdate: Subscription | null = null;

  constructor(
    private activityService: ActivityService,
    private activityTypeService: ActivityTypeService,
    private monitorService: MonitorService
  ) {}

  ngOnInit() {
    this.activityTypeService.getActivityTypes().subscribe(response => {
      this.activityTypes.set(response);
    });
    this.monitorService.getMonitors().subscribe(response => {
      this.monitors.set(response);
    });

    this.loadActivities();
    this.subscriptionUpdate = this.activityService.changesOnActivities.subscribe(() => {
      this.loadActivities();
    });
  }

  ngOnDestroy() {
    this.subscriptionUpdate!.unsubscribe();
  }

  get dateLabel(): string {
    return this.selectedDate().toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  loadActivities() {
    this.activityService
      .getActivities(this.formatDate(this.selectedDate()))
      .subscribe(response => {
        this.activities.set(response);
      });
  }

  // Devuelve la actividad que empieza a esa hora, o null si el bloque está libre
  getActivity(start: string): Activity | null {
    const found = this.activities().find(
      activity => activity.date_start.substring(11, 16) === start
    );
    return found ? found : null;
  }

  // El API espera la fecha como dd-MM-yyyy
  private formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return day + '-' + month + '-' + date.getFullYear();
  }

  // Une el día elegido con la hora del bloque: yyyy-MM-ddTHH:mm:ss
  private buildDateTime(time: string): string {
    const date = this.selectedDate();
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return date.getFullYear() + '-' + month + '-' + day + 'T' + time + ':00';
  }

  selectDate(date: Date) {
    this.selectedDate.set(new Date(date));
    this.loadActivities();
  }

  previousDay() {
    const date = new Date(this.selectedDate());
    date.setDate(date.getDate() - 1);
    this.selectDate(date);
  }

  nextDay() {
    const date = new Date(this.selectedDate());
    date.setDate(date.getDate() + 1);
    this.selectDate(date);
  }

  openCreatePopup(slot: { start: string; end: string }) {
    this.editingActivity.set(null);
    this.formDateStart.set(this.buildDateTime(slot.start));
    this.formDateEnd.set(this.buildDateTime(slot.end));
    this.showActivityPopup.set(true);
  }

  openEditPopup(slot: { start: string; end: string }) {
    this.editingActivity.set(this.getActivity(slot.start));
    this.formDateStart.set(this.buildDateTime(slot.start));
    this.formDateEnd.set(this.buildDateTime(slot.end));
    this.showActivityPopup.set(true);
  }

  closePopup() {
    this.showActivityPopup.set(false);
    this.editingActivity.set(null);
  }

  saveActivity(activity: ActivityNew) {
    const editing = this.editingActivity();

    const request = editing
      ? this.activityService.updateActivity(editing.id, activity)
      : this.activityService.addActivity(activity);

    request.subscribe({
      next: () => {
        this.activityService.notifyUpdateActivities(null);
        this.closePopup();
      },
      error: error => {
        alert(error.error ? error.error.description : 'No se ha podido guardar la actividad');
      }
    });
  }

  deleteActivity(slot: { start: string; end: string }) {
    const activity = this.getActivity(slot.start);

    if (activity) {
      this.activityService.deleteActivity(activity.id).subscribe({
        next: () => {
          this.activityService.notifyUpdateActivities(null);
        },
        error: error => {
          alert(error.error ? error.error.description : 'No se ha podido borrar la actividad');
        }
      });
    }
  }
}
