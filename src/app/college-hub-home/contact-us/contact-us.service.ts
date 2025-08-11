import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

export interface Course {
  id: number;
  name: string;
  code?: string;
  category?: string;
}

export interface CoursesResponse {
  status: boolean;
  statusCode: number;
  timestamp: string;
  message: string;
  data: { name: string; slug: string; board: string }[];
  error: any;
}

@Injectable({
  providedIn: 'root'
})
export class ContactUsService {
  private apiUrl = environment.apiBaseUrl + '/public';

  constructor(private http: HttpClient) {}

  sendContactForm(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/contact-us`, data);
  }

  sendpopup(data: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/student-data`, data);
  }


  getCourses(): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses-for-popup`);
  }
}