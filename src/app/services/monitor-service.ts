import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, ReplaySubject } from 'rxjs';
import { API_URL } from '../config/api.config';
import { Monitor } from '../models/monitor.model';

@Injectable({
  providedIn: 'root'
})
export class MonitorService {
  updateSubject: ReplaySubject<any> = new ReplaySubject();
  changesOnMonitors: Observable<any> = this.updateSubject.asObservable();

  constructor(private http: HttpClient) {}

  notifyUpdateMonitors(data: any) {
    this.updateSubject.next(data);
  }

  getMonitors(): Observable<Monitor[]> {
    return this.http.get<Monitor[]>(`${API_URL}/monitors`);
  }

  addMonitor(monitor: Monitor): Observable<Monitor> {
    return this.http.post<Monitor>(`${API_URL}/monitors`, monitor);
  }

  updateMonitor(id: number, monitor: Monitor): Observable<Monitor> {
    return this.http.put<Monitor>(`${API_URL}/monitors/${id}`, monitor);
  }

  deleteMonitor(id: number): Observable<void> {
    return this.http.delete<void>(`${API_URL}/monitors/${id}`);
  }
}
