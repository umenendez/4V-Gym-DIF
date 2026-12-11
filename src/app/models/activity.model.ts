import { ActivityType } from './activity-type.model';
import { Monitor } from './monitor.model';

export class Activity {
  id: number;
  activity_type: ActivityType;
  monitors: Monitor[];
  date_start: string;
  date_end: string;

  constructor(id: number, activityType: ActivityType, monitors: Monitor[], dateStart: string, dateEnd: string) {
    this.id = id;
    this.activity_type = activityType;
    this.monitors = monitors;
    this.date_start = dateStart;
    this.date_end = dateEnd;
  }
}