import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  searchTerm: string = '';
  isMenuOpen: boolean = false;
  currentRoute: any;

  constructor(
    private activatedRoute: ActivatedRoute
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
}
