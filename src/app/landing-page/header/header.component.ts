import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  // searchTerm: string = '';

  // search() {
  // }

  // clearSearch() {
  //   this.searchTerm = '';
  // }

  searchTerm: string = '';
  isMenuOpen: boolean = false;

  search() {
    // Implement search functionality
  }

  clearSearch() {
    this.searchTerm = '';
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

}
