import { Injectable } from '@angular/core';
import { Observable, of, ReplaySubject } from 'rxjs';
import { Activity } from '../models/activity.model';
import { ActivityNew } from '../models/activity-new.model';
import { ActivityTypeService } from './activity-type-service';
import { MonitorService } from './monitor-service';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnActivities: Observable<any> = this.updateSubject.asObservable();

  private activities: ActivityNew[] = [
    new ActivityNew(2, [1], '2023-12-07T10:00:00', '2023-12-07T11:30:00', 1),
    new ActivityNew(1, [1, 4], '2023-12-07T17:30:00', '2023-12-07T19:00:00', 2)
  ];
  private nextId = 3;

  constructor(
    private monitorService: MonitorService,
    private activityTypeService: ActivityTypeService
  ) {}

  notifyUpdateActivities(data: any) {
    this.updateSubject.next(data);
  }

  private toActivity(a: ActivityNew): Activity {
    const type = this.activityTypeService.findById(a.activity_type_id)!;
    const monitors = a.monitors_id.map(id => this.monitorService.findById(id)!);
    return new Activity(a.id!, type, monitors, a.date_start, a.date_end);
  }

  // date llega como dd-MM-yyyy, igual que lo pedirá el API
  getActivities(date: string): Observable<Activity[]> {
    const isoDate = date.split('-').reverse().join('-');
    const result = this.activities
      .filter(a => a.date_start.startsWith(isoDate))
      .map(a => this.toActivity(a));
    return of(result);
  }

  addActivity(activity: ActivityNew): Observable<Activity> {
    const nueva = new ActivityNew(
      activity.activity_type_id, activity.monitors_id,
      activity.date_start, activity.date_end, this.nextId++
    );
    this.activities.push(nueva);
    return of(this.toActivity(nueva));
  }

  updateActivity(id: number, activity: ActivityNew): Observable<Activity> {
    const actualizada = new ActivityNew(
      activity.activity_type_id, activity.monitors_id,
      activity.date_start, activity.date_end, id
    );
    this.activities = this.activities.map(a => (a.id === id ? actualizada : a));
    return of(this.toActivity(actualizada));
  }

  deleteActivity(id: number): Observable<void> {
    this.activities = this.activities.filter(a => a.id !== id);
    return of(undefined);
  }
  hasActivitiesWithMonitor(monitorId: number): boolean {
    return this.activities.some(a => a.monitors_id.includes(monitorId));
  }
}