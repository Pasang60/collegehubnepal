import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class SearchService {
   private searchResultsSubject = new BehaviorSubject<any[]>([]);
  searchResults$ = this.searchResultsSubject.asObservable();

  private apiUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

getSearchData(searchTerm: string): Observable<any> {
  return this.http.get<any>(`${this.apiUrl}/public/search?query=${searchTerm}&page=0&size=12`);
}


  

    clearSearchResults(): void {
    this.searchResultsSubject.next([]);
  }

}
