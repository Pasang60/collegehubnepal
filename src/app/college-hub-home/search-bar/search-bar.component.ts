import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss'
})
export class SearchBarComponent implements OnInit, OnDestroy {


  filteredData: any[] = [];
  searchTerm: string = '';
  private routerSubscription!: Subscription;

  constructor(
    private router: Router,
    private searchService: SearchService
  ) { }

  ngOnInit(): void {

    this.searchService.searchResults$.subscribe((results: any) => {
      this.filteredData = results;

      console.log('Search Results:', this.filteredData);
      
    });

    // Subscribe to router events to clear search on navigation
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.clearSearch();
    });

  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  search() {
  }

  clearSearch() {
    this.searchTerm = '';
    this.filteredData = [];
    this.searchService.clearSearchResults();
  }

  onSearch(event: Event) {
    const searchTerm = (event.target as HTMLInputElement).value;
    if (searchTerm.length > 2) {
      this.searchService.search(searchTerm);
    }
  }

  selectResult(slug: any, type: string): void {
    if (type === 'College') {
      this.router.navigate([`/college/${slug}`]);
    }
    else if (type === 'University') {
      this.router.navigate([`/university/${slug}`]);
    }
    else {
      this.router.navigate([`/program/${slug}`]);
    }

    this.clearSearch();
  }

}
