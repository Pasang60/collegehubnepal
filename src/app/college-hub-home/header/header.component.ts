import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isMenuOpen: boolean = false;
  currentRoute: any;
  data: any[] = [];
  filteredData: any[] = [];
  searchTerm: string = '';


  constructor(
    private activatedRoute: ActivatedRoute,
    private searchService: SearchService
  ) { }

  ngOnInit(): void {
    this.currentRoute = window.location.pathname;
  }

  search() {
  }

  clearSearch() {
    this.searchTerm = '';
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

  onSearch() {
    if (this.searchTerm) {
      this.filteredData = this.data.filter(item =>
        item.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.course.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredData = this.data;
    }
  }
}
