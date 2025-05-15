import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {environment} from "../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class CollegeService {
 private baseUrl: string = environment.backendBaseV1+ '/public/college';

  constructor(private httpClient: HttpClient) {}

  getAllColleges(page: number = 0, size: number = 10): Observable<any> {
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
  return this.httpClient.post(`${environment.backendBaseV1}/queries/save`, data);
}


  getCoursesByCollegeId(collegeId: number): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${collegeId}/courses`);
  }


  
}
