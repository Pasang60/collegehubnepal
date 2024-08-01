import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  searchTerm: string = '';
  isMenuOpen: boolean = false;

  search() {
    // Implement your search logic here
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
      }, 500); // Match the duration of the animation
    } else {
      this.isMenuOpen = true;
      overlay.classList.add('show');
      hamburger.classList.add('open');
    }
  }
}
