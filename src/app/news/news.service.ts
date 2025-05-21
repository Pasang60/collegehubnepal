import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private apiUrl = environment.apiBaseUrl+'/news-notice';
  private newsUrl = environment.apiBaseUrl+'/news';
  
  constructor(private http: HttpClient) { }

  getAllNews(page: number = 0, size: number = 15): Observable<any> {
      return this.http.get(`${this.apiUrl}/public/news?page=${page}&size=${size}`);
    }
}
