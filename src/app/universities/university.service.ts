import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {environment} from "../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class UniversityService {
  private baseUrl: string = environment.backendBaseV1+ '/public/board';

  constructor(private httpClient: HttpClient) {}

  getAllBoards(): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}`);
  }

  getBoardBySlug(slug: string): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}/${slug}`);
  }

}
