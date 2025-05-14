import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from "../../../environments/environment.development";
import {EventDetail, Event} from "./event.model";
import {map} from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private baseUrl = `${environment.backendBaseV1}/public/event`;

  constructor(private http: HttpClient) {}

  /**
   * Get all events
   */
  getEvents(): Observable<any> {
    return this.http.get<any>(this.baseUrl);
  }

  /**
   * Get event detail by slug
   * @param slug The event slug
   */
  getEventBySlug(slug: string): Observable<EventDetail> {
    return this.http.get<{ data: EventDetail }>(`${this.baseUrl}/${slug}`).pipe(
      map(response => response.data)
    );
  }
}
