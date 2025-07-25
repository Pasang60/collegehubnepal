import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {environment} from "../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class CollegeService {
 private baseUrl: string = environment.apiBaseUrl+ '/public/college';
   private newsUrl: string = `${environment.apiBaseUrl}/public/news`;


  constructor(private httpClient: HttpClient) {}

  getAllColleges(page: number = 0, size: number = 10000): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}?page=${page}&size=${size}`);
  }

  getCollegeById(id: number): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${id}`);
  }

  getCollegeBySlug(slug: string): Observable<any> {
    return this.httpClient.get(`${this.baseUrl}/${slug}`);
  }

  //admission // Admission enquiry
  saveAdmission(admission: any): Observable<any> {
    return this.httpClient.post(`${this.baseUrl}/admission`, admission);
  }


submitEnquiry(data: any): Observable<any> {
  return this.httpClient.post(`${environment.apiBaseUrl}/queries/save`, data);
}


  getCoursesByCollegeId(collegeId: number): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${collegeId}/courses`);
  }

getAllNews(page: number = 0, size: number = 12): Observable<any> {
  return this.httpClient.get(`${environment.apiBaseUrl}/public/news?page=${page}&size=${size}`);
}

}
