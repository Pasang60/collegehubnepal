import { Component, OnInit } from '@angular/core';
import { AdmissionService } from '../admission.service';

@Component({
  selector: 'app-admission-list',
  templateUrl: './admission-list.component.html',
  styleUrl: './admission-list.component.scss'
})
export class AdmissionListComponent implements OnInit {
  admissions: any[] = [];
  pagination: any;
  loading = true;
  error: string | null = null;
  currentPage = 0;
  pageSize = 10;

  constructor(private admissionsService: AdmissionService) { }

  ngOnInit(): void {
    this.loadAdmissions();
  }

  loadAdmissions(): void {
    this.loading = true;
    this.error = null;

    this.admissionsService.getAllAdmissions(this.currentPage, this.pageSize)
      .subscribe({
        next: (response) => {
          if (response && response.status) {
            this.admissions = response.data.content;
            this.pagination = {
              totalPages: response.data.totalPages,
              totalElements: response.data.totalElements,
              number: response.data.number,
              size: response.data.size
            };
          } else {
            this.error = 'Failed to load admissions data';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'An error occurred while fetching admission notices. Please try again later.';
          this.loading = false;
          console.error('Error fetching admissions:', err);
        }
      });
  }

  changePage(page: number): void {
    if (page >= 0 && page < this.pagination.totalPages) {
      this.currentPage = page;
      this.loadAdmissions();
      // Scroll to top after page change
      window.scrollTo(0, 0);
    }
  }

  getPageNumbers(): number[] {
    const pageCount = this.pagination.totalPages;
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }
}