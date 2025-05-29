import { Component, ElementRef, HostListener, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { SearchService } from '../../services/search.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { environment } from '../../../environments/environment.development';

import {SiteConfigService} from "../../services/site_config.service";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  env = environment;
  loginUrl = `${this.env.frontendBaseUrl}/auth/login`;
  


  @ViewChild('searchDropdown') searchDropdown!: ElementRef;

  isMenuOpen: boolean = false;
  currentRoute: any;
  filteredData: any[] = [];
  searchTerm: string = '';
  private routerSubscription!: Subscription;

  configuration$ = this.siteCfg.config$;


  constructor(
    private router: Router,
    private searchService: SearchService,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private siteCfg: SiteConfigService
  ) {
    this.configuration$.subscribe(config => {});
    console.log("config", this.configuration$);
  }

  @HostListener('document:click', ['$event'])
onDocumentClick(event: MouseEvent): void {
  const clickedInsideDropdown = this.searchDropdown?.nativeElement.contains(event.target);
  const clickedInsideSearchInput = this.elementRef.nativeElement.querySelector('.search-input')?.contains(event.target);
  const clickedInsideSearchButton = this.elementRef.nativeElement.querySelector('.search-button')?.contains(event.target);

  if (!clickedInsideDropdown && !clickedInsideSearchInput && !clickedInsideSearchButton) {
    this.closeSearchDropdown();
  }
}


  ngOnInit(): void {
    this.currentRoute = window.location.pathname;

    this.searchService.searchResults$.subscribe((results: any) => {
      this.filteredData = results;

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

  toggleMenu() {
    const overlay = document.querySelector('.mobile-menu-overlay') as HTMLElement;
    const hamburger = document.querySelector('.mobile-hamburger') as HTMLElement;

    if (this.isMenuOpen) {
      overlay.classList.remove('show');
      overlay.classList.add('hide');
      hamburger.classList.remove('open');

      setTimeout(() => {
        this.isMenuOpen = false;
        overlay.classList.remove('hide');
      }, 500);
    } else {
      this.isMenuOpen = true;
      overlay.classList.add('show');
      hamburger.classList.add('open');
    }
  }

  onSearch(event: Event) {
    const searchTerm = (event.target as HTMLInputElement).value;
    if (searchTerm.length > 2) {
      this.searchService.search(searchTerm);
    }
    else{
      this.searchService.clearSearchResults();
    }
  }

  selectResult(slug: any, type: string): void {
    if(type === 'College') {
      this.router.navigate([`/college/${slug}`]);
    }
    else if(type === 'University') {
      this.router.navigate([`/university/${slug}`]);
    }
    else{
      this.router.navigate([`/program/${slug}`]);
    }

    this.clearSearch();
  }

  closeSearchDropdown(): void {
    this.filteredData = [];
    this.searchService.clearSearchResults();
  }

  @HostListener('window:scroll') onWindowScroll() {
    const windowScroll = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    if(this.currentRoute !== '/'){
      if (windowScroll > 0) {
        this.renderer.addClass(this.elementRef.nativeElement, 'sticky-heading');
      } else {
        this.renderer.removeClass(this.elementRef.nativeElement, 'sticky-heading');
      }
    }
  }


}
