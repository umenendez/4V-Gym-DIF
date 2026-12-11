export class ActivityType {
  id: number;
  name: string;
  'number-monitors': number;

  constructor(id: number, name: string, numberMonitors: number) {
    this.id = id;
    this.name = name;
    this['number-monitors'] = numberMonitors;
  }
}