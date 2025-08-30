import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {

  constructor(private http: HttpClient) { }

  saveIncident(payload: any): Observable<any> {
    return this.http.post('http://localhost:8080/ai-insight/save-incident', payload);
  }

  getIncidentDetails(): Observable<any> {
    return this.http.get('http://localhost:8080/ai-insight/get-insights');
  }
}
