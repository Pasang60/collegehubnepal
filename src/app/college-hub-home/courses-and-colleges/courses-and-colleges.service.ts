import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CoursesAndCollegesService {
  private baseUrl: string = `${environment.apiBaseUrl}/public`;

  constructor(private httpClient: HttpClient) {}

   getAllCoursesAndColleges(): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/course/colleges`);
  }

  saveMultipleQuestions(question: any): Observable<any> {
    return this.httpClient.post<any>(`${this.baseUrl}/save-multiple`, question);
  }
}