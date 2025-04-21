import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AdService {
  private apiUrl = environment.backendBaseV1 + '/advertisement-bookings';
  private mockDataUrlForAdBox = 'assets/mock-data/ad-box.json'; // Path to the mock JSON file
  private mockDataUrlForSidebar = 'assets/mock-data/side-ads.json'; // Path to the mock JSON file

  constructor(private http: HttpClient) {}

  getAdBoxData() {
    return this.http
      .get<any>(
        `${this.apiUrl}/placement?page=0&size=10&placementType=HEADER&adCreativeStatus=APPROVED`
      )
      .pipe(
        // Transform API response to flat ad format
        map((res) => {
          const content = res.data?.content || [];
          const creatives = content.map((item: any) => ({
            id: item.creative.id,
            image: this.sanitizeFilePath(item.creative.filePath),
            link: item.creative.redirectUrl,
            altText: item.creative.name,
          }));
          return creatives;
        }),
        // Fallback to mock data if API fails
        catchError((error) => {
          console.error('API call failed, falling back to mock data:', error);
          return this.http.get<any>(this.mockDataUrlForAdBox).pipe(
            map((mockData) => mockData.adBox || [])
          );
        })
      );
  }

  getSidebarAdBoxData() {
    return this.http
      .get<any>(
        `${this.apiUrl}/placement?page=0&size=15&placementType=SIDEBAR&adCreativeStatus=APPROVED`
      )
      .pipe(
        // Transform API response to flat ad format
        map((res) => {
          const content = res.data?.content || [];
          const creatives = content.map((item: any) => ({
            id: item.creative.id,
            image: this.sanitizeFilePath(item.creative.filePath),
            link: item.creative.redirectUrl,
            altText: item.creative.name,
          }));
          return creatives;
        }),
        // Fallback to mock data if API fails
        catchError((error) => {
          console.error('API call failed, falling back to mock data:', error);
          return this.http.get<any>(this.mockDataUrlForSidebar).pipe(
            map((mockData) => mockData.adBox || [])
          );
        })
      );
  }

  // Optional: sanitize file paths if needed
  private sanitizeFilePath(filePath: string): string {
    if (!filePath) return '';
    return decodeURIComponent(filePath); // Adjust or clean up as needed
  }
}