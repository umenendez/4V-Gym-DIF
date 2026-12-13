import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/api.config';
import { ActivityType } from '../models/activity-type.model';

@Injectable({
  providedIn: 'root'
})
export class ActivityTypeService {
  constructor(private http: HttpClient) {}

  getActivityTypes(): Observable<ActivityType[]> {
    return this.http.get<ActivityType[]>(`${API_URL}/activity-types`);
  }
}
