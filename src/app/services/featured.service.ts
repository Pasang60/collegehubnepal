import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FeaturedService {
  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { } 

   getFeaturedCollege(): Observable<any> {
      return this.http.get(`${this.apiUrl}/college/featured`);
    }
}
