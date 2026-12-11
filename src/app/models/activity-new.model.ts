export class ActivityNew {
  id?: number;
  activity_type_id: number;
  monitors_id: number[];
  date_start: string;
  date_end: string;

  constructor(activityTypeId: number, monitorsId: number[], dateStart: string, dateEnd: string, id?: number) {
    this.activity_type_id = activityTypeId;
    this.monitors_id = monitorsId;
    this.date_start = dateStart;
    this.date_end = dateEnd;
    this.id = id;
  }
}