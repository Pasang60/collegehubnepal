import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import {Observable, of} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private baseUrl: string = environment.apiBaseUrl + '/public/news';


  constructor(private http: HttpClient) { }

  getAllNews(page: number = 0, size: number = 15): Observable<any> {
    return this.http.get(`${this.baseUrl}?page=${page}&size=${size}`);
  }



  getNewsDetail(slug: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${slug}`);
  }

}
