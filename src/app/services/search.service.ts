import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, forkJoin } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private searchResultsSource = new BehaviorSubject<any[]>([]);
  searchResults$ = this.searchResultsSource.asObservable();

  private collegeData: any[] = [];
  private universityData: any[] = [];
  private programData: any[] = [];

  constructor(private http: HttpClient) {
    this.loadAllData();
  }

  private loadAllData(): void {
    forkJoin({
      colleges: this.http.get<any[]>('assets/mock-data/all-colleges.json'),
      universities: this.http.get<any[]>('assets/mock-data/universities.json'),
      programs: this.http.get<any[]>('assets/mock-data/programs.json')
    }).subscribe({
      next: data => {
        this.collegeData = Array.isArray(data.colleges) ? data.colleges : [];
        this.universityData = Array.isArray(data.universities) ? data.universities : [];
        this.programData = Array.isArray(data.programs) ? data.programs : [];
      },
      error: err => {
        console.error('Failed to load data', err);
      }
    });
  }

  search(term: string): void {
    const results = [
      ...this.searchInData(this.collegeData, term, 'College'),
      ...this.searchInData(this.universityData, term, 'University'),
      ...this.searchInData(this.programData, term, 'Program')
    ];

    // if (results.length === 0) {
    //   results.push({ type: 'NoResult', title: 'No results found' });
    // }

    this.searchResultsSource.next(results);
  }

  private searchInData(data: any[], term: string, type: string): any[] {
    if (!Array.isArray(data)) {
      console.error(`Expected array for type ${type}, but got:`, data);
      return [];
    }

    const filteredResults = data.filter(item =>
      Object.values(item).some(value =>
        String(value).toLowerCase().includes(term.toLowerCase())
      )
    ).map(item => ({ ...item, type }));

    return filteredResults;
  }

  clearSearchResults() {
    this.searchResultsSource.next([]);
  }
}
