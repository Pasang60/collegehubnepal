import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  Renderer2,
  ViewChild
} from '@angular/core';
import { SearchService } from '../../services/search.service';
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { SiteConfigService } from '../../services/site_config.service';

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
  currentRoute: string = '';
  filteredData: Array<{ slug: string; type: string; [key: string]: any }> = [];
  searchTerm: string = '';
  private routerSubscription!: Subscription;

  configuration$ = this.siteCfg.config$;

  constructor(
    private router: Router,
    private searchService: SearchService,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    private siteCfg: SiteConfigService
  ) {}

  ngOnInit(): void {
    this.currentRoute = window.location.pathname;

    // Subscribe to live search results
    this.searchService.searchResults$.subscribe((results) => {
      this.filteredData = results || [];
    });

    // Detect route changes to reset search
    this.routerSubscription = this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe((event) => {
        this.currentRoute = event.urlAfterRedirects;
        this.clearSearch();
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  // Close search dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const clickedInsideDropdown = this.searchDropdown?.nativeElement.contains(target);
    const clickedInsideSearchInput = this.elementRef.nativeElement
      .querySelector('.search-input')
      ?.contains(target);
    const clickedInsideSearchButton = this.elementRef.nativeElement
      .querySelector('.search-button')
      ?.contains(target);

    if (!clickedInsideDropdown && !clickedInsideSearchInput && !clickedInsideSearchButton) {
      this.closeSearchDropdown();
    }
  }

  // Add scroll class to header
  @HostListener('window:scroll')
  onWindowScroll(): void {
    const windowScroll =
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    if (windowScroll > 0) {
      this.renderer.addClass(this.elementRef.nativeElement, 'scrolled');
    } else {
      this.renderer.removeClass(this.elementRef.nativeElement, 'scrolled');
    }
  }

  // On typing in search input
  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm = value;
    if (value.length > 2) {
      this.searchService.getSearchData(value);
    } else {
      this.searchService.clearSearchResults();
    }
  }

  // Triggered when search button is clicked
  search(): void {
    if (this.searchTerm.length > 2) {
      this.searchService.getSearchData(this.searchTerm);
    }
  }

  // Clear all search data
  clearSearch(): void {
    this.searchTerm = '';
    this.filteredData = [];
    this.searchService.clearSearchResults();
  }

  // Close dropdown without clearing input
  closeSearchDropdown(): void {
    this.filteredData = [];
    this.searchService.clearSearchResults();
  }

  // Navigate when search result is clicked
  selectResult(slug: string, type: string): void {
    switch (type) {
      case 'College':
        this.router.navigate([`/college/${slug}`]);
        break;
      case 'University':
        this.router.navigate([`/university/${slug}`]);
        break;
      default:
        this.router.navigate([`/program/${slug}`]);
    }

    this.clearSearch();
  }

  // Toggle mobile menu open/close
  toggleMenu(): void {
    const overlay = document.querySelector('.mobile-menu-overlay') as HTMLElement;
    const hamburger = document.querySelector('.mobile-hamburger') as HTMLElement;

    if (this.isMenuOpen) {
      overlay?.classList.remove('show');
      overlay?.classList.add('hide');
      hamburger?.classList.remove('open');

      setTimeout(() => {
        this.isMenuOpen = false;
        overlay?.classList.remove('hide');
      }, 500);
    } else {
      this.isMenuOpen = true;
      overlay?.classList.add('show');
      hamburger?.classList.add('open');
    }
  }
}
