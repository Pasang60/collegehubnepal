import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';
import { debounceTime, distinctUntilChanged, Subject, switchMap, of } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent implements OnInit {
  filteredData: any[] = [];
  searchTerm: string = '';
  private searchSubject = new Subject<string>();

  constructor(
    private router: Router,
    private searchService: SearchService
  ) {}

  ngOnInit(): void {
    this.getSearch();
  }

  getSearch(): void {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: string) => {
        const trimmed = term.trim();
        if (trimmed.length < 2) {
          this.filteredData = [];
          return of([]); // Don't call API for short input
        }
        return this.searchService.getSearchData(trimmed);
      })
    ).subscribe((response: any) => {
      if (response && response.data) {
        const data: any[] = [];

        if (response.data.colleges?.content?.length) {
          data.push(...response.data.colleges.content.map((item: any) => ({
            title: item.name,
            slug: item.slug,
            type: 'college'
          })));
        }

        if (response.data.courses?.content?.length) {
          data.push(...response.data.courses.content.map((item: any) => ({
            title: item.name,
            slug: item.slug,
            type: 'course'
          })));
        }

        if (response.data.boards?.content?.length) {
          data.push(...response.data.boards.content.map((item: any) => ({
            title: item.name,
            slug: item.slug,
            type: 'board'
          })));
        }

        this.filteredData = data;
      } else {
        this.filteredData = [];
      }
    });
  }

  onSearch(event: Event): void {
    const input = (event.target as HTMLInputElement).value;
    this.searchTerm = input;
    this.searchSubject.next(input);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredData = [];
  }

  selectResult(slug: string, type: string): void {
    this.filteredData = [];
    let routePath = '';
    switch (type.toLowerCase()) {
      case 'college':
        routePath = `/college/${slug}`;
        break;
      case 'course':
        routePath = `/program/${slug}`;
        break;
      case 'board':
        routePath = `/university/${slug}`;
        break;
      default:
        routePath = `/${type.toLowerCase()}/${slug}`;
    }
    this.router.navigate([routePath]);
  }
}
