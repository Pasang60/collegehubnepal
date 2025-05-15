import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { AdmissionService } from '../admission.service';

@Component({
  selector: 'app-admission-detail',
  templateUrl: './admission-detail.component.html',
  styleUrl: './admission-detail.component.scss'
})
export class AdmissionDetailComponent implements OnInit {
  admission: any;
  loading = true;
  error: string | null = null;
  slug: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private admissionsService: AdmissionService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.slug = params.get('slug') || '';
      if (this.slug) {
        this.loadAdmissionDetail();
      } else {
        this.router.navigate(['/admissions']);
      }
    });
  }

  loadAdmissionDetail(): void {
    this.loading = true;
    this.error = null;

    this.admissionsService.getAdmissionDetail(this.slug)
      .subscribe({
        next: (response) => {
          if (response && response.status) {
            this.admission = response.data;
          } else {
            this.error = 'Failed to load admission details';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'An error occurred while fetching admission details. Please try again later.';
          this.loading = false;
          console.error('Error fetching admission detail:', err);
        }
      });
  }

  getDaysLeft(): number {
    if (!this.admission || !this.admission.endDate) return 0;
    
    const endDate = new Date(this.admission.endDate);
    const today = new Date();
    
    // Calculate difference in milliseconds
    const diffTime = endDate.getTime() - today.getTime();
    
    // Convert to days and round down
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays > 0 ? diffDays : 0;
  }

  formatDiscipline(discipline: string): string {
    // Convert EDUCATION_TEACHING to Education Teaching
    return discipline.split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
}