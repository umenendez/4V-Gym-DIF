import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ActivityType } from '../models/activity-type.model';

@Injectable({
  providedIn: 'root'
})
export class ActivityTypeService {
  private activityTypes: ActivityType[] = [
    new ActivityType(1, 'BodyPump', 2),
    new ActivityType(2, 'Spinning', 1),
    new ActivityType(3, 'Pilates', 1)
  ];

  getActivityTypes(): Observable<ActivityType[]> {
    return of([...this.activityTypes]);
  }

  findById(id: number): ActivityType | undefined {
    return this.activityTypes.find(type => type.id === id);
  }
}