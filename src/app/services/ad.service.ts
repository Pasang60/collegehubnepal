import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AdService {
  private apiUrl = environment.backendBaseV1;
  private mockDataUrlForSidebar = 'assets/mock-data/sidebar-ad-box.json'; // Path to your mock data file

  constructor(private http: HttpClient) {}

  getHeaderPlacements() {
    return this.http.get<any>(`${this.apiUrl}/advertisement-placements?page=0&size=10&placementType=HEADER`);
  }
  
  getCurrentBooking(placementId: number) {
    return this.http.get<any>(`${this.apiUrl}/advertisement-bookings/current-booking/${placementId}`);
  }

  getSidebarPlacements() {
    return this.http.get<any>(`${this.apiUrl}/advertisement-placements?page=0&size=15&placementType=SIDEBAR`);
  }
}