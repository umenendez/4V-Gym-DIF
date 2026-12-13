import { Component, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { Activity } from '../../models/activity.model';
import { ActivityService } from '../../services/activity-service';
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

  showActivityPopup = signal(false);
  selectedSlot = signal<{ start: string; end: string } | null>(null);

  // Los 3 bloques de cada día son siempre fijos
  timeSlots = [
    { start: '10:00', end: '11:30' },
    { start: '13:30', end: '15:00' },
    { start: '17:30', end: '19:00' },
  ];

  private subscriptionUpdate: Subscription | null = null;

  constructor(private activityService: ActivityService) {}

  ngOnInit() {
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

  openActivityPopup(slot: { start: string; end: string }) {
    this.selectedSlot.set(slot);
    this.showActivityPopup.set(true);
  }

  closeActivityPopup() {
    this.showActivityPopup.set(false);
    this.selectedSlot.set(null);
  }

  // Provisional: el formulario de actividad lo completamos en el siguiente paso
  saveActivity() {
    this.closeActivityPopup();
  }
}