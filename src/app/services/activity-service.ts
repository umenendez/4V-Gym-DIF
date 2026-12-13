import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, ReplaySubject } from 'rxjs';
import { API_URL } from '../config/api.config';
import { Activity } from '../models/activity.model';
import { ActivityNew } from '../models/activity-new.model';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {
  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnActivities: Observable<any> = this.updateSubject.asObservable();

  constructor(private http: HttpClient) {}

  notifyUpdateActivities(data: any) {
    this.updateSubject.next(data);
  }

  // date va en formato dd-MM-yyyy
  getActivities(date: string): Observable<Activity[]> {
    return this.http.get<Activity[]>(`${API_URL}/activities?date=${date}`);
  }

  addActivity(activity: ActivityNew): Observable<Activity> {
    return this.http.post<Activity>(`${API_URL}/activities`, activity);
  }

  updateActivity(id: number, activity: ActivityNew): Observable<Activity> {
    return this.http.put<Activity>(`${API_URL}/activities/${id}`, activity);
  }

  deleteActivity(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/activities/${id}`);
  }
}
