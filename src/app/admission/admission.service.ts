import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AdmissionService {
  private apiUrl = environment.backendBaseV1+'/admission-notice';
  private admissionUrl = environment.backendBaseV1+'/admission';

  constructor(private http: HttpClient) { }

  getAllAdmissions(page: number = 0, size: number = 15): Observable<any> {
    return this.http.get(`${this.apiUrl}/all?page=${page}&size=${size}`);
  }

  getAdmissionDetail(slug: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/get/${slug}`);
  }

  submitAdmissionApplication(applicationData: any): Observable<any> {
    return this.http.post(`${this.admissionUrl}/save`, applicationData);
  }
}
