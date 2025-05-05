import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {environment} from "../../environments/environment.development";

@Injectable({
  providedIn: 'root'
})
export class ProgramsService {
  private baseUrl: string = environment.backendBaseV1+ '/public/course';

  constructor(private httpClient: HttpClient) {}

  getAllPrograms(page: number = 0, size: number = 10): Observable<any> {
    return this.httpClient.get<any>(`${this.baseUrl}?page=${page}&size=${size}`);
  }

  getProgramBySlug(slug: string) {
    return this.httpClient.get<any>(`${this.baseUrl}/${slug}`);
  }
}
