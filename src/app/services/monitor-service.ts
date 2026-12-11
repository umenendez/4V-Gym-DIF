import { Injectable } from '@angular/core';
import { Observable, of, ReplaySubject } from 'rxjs';
import { Monitor } from '../models/monitor.model';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {
  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnMonitors: Observable<any> = this.updateSubject.asObservable();

  private monitors: Monitor[] = [
    new Monitor('Miguel Goyena', 'miguel_goyena@cuatrovientos.org', '643231413', '', 1),
    new Monitor('Lurdes Dominguez', 'ldominguez@gmail.com', '643231413', '', 2),
    new Monitor('Joaquin Rodriguez', 'jrodri@hotmail.es', '643231413', '', 3),
    new Monitor('Lucia Rodriguez', 'lucia.rodriguez@gmail.com', '654767676', '', 4)
  ];
  private nextId = 5;

  notifyUpdateMonitors(data: any) {
    this.updateSubject.next(data);
  }

  getMonitors(): Observable<Monitor[]> {
    return of([...this.monitors]);
  }

  findById(id: number): Monitor | undefined {
    return this.monitors.find(monitor => monitor.id === id);
  }

  addMonitor(monitor: Monitor): Observable<Monitor> {
    const nuevo = new Monitor(monitor.name, monitor.email, monitor.phone, monitor.photo, this.nextId++);
    this.monitors.push(nuevo);
    return of(nuevo);
  }

  updateMonitor(id: number, monitor: Monitor): Observable<Monitor> {
    const actualizado = new Monitor(monitor.name, monitor.email, monitor.phone, monitor.photo, id);
    this.monitors = this.monitors.map(m => (m.id === id ? actualizado : m));
    return of(actualizado);
  }

  deleteMonitor(id: number): Observable<void> {
    this.monitors = this.monitors.filter(m => m.id !== id);
    return of(undefined);
  }
}