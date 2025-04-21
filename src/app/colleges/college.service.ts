import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CollegeService {
 private baseUrl: string = 'http://localhost:8282/api/v1/public';

  constructor(private httpClient: HttpClient) {}

  getAllColleges(page: number = 0, size: number = 10): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/college?page=${page}&size=${size}`);
  }
}
