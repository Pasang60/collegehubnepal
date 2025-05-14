import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from "../../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class ContactUsService {
  private apiUrl = environment.backendBaseV1+ '/public/contact-us';

  constructor(private http: HttpClient) {}

  sendContactForm(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }
}
