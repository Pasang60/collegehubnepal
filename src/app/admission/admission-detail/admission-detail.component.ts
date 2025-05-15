import { AfterViewChecked, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { AdmissionService } from '../admission.service';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { environment } from '../../../environments/environment.development';
import { Modal } from 'bootstrap';

@Component({
  selector: 'app-admission-detail',
  templateUrl: './admission-detail.component.html',
  styleUrl: './admission-detail.component.scss'
})
export class AdmissionDetailComponent implements OnInit, AfterViewChecked {
  admission: any;
  loading = true;
  error: string | null = null;
  slug: string = '';
  applicationForm!: FormGroup;
  formSubmitting = false;
  formSubmitted = false;
  formError: string | null = null;
  applicationModal: any;
  modalInitialized = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private admissionsService: AdmissionService,
    private fb: FormBuilder,
    private http: HttpClient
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

    this.initApplicationForm();
  }

  ngAfterViewChecked(): void {
    if (!this.modalInitialized && document.getElementById('applicationModal')) {
      const modalElement = document.getElementById('applicationModal');
      if (modalElement) {
        this.applicationModal = new Modal(modalElement, {
          backdrop: 'static',
          keyboard: false
        });
        this.modalInitialized = true;
      }
    }
  }

  initApplicationForm(): void {
    this.applicationForm = this.fb.group({
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      message: [''],
      agreeTerms: [false, [Validators.requiredTrue]]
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

  openApplyModal(): void {
    // Reset form and states
    this.applicationForm.reset();
    this.formSubmitted = false;
    this.formSubmitting = false;
    this.formError = null;
    this.applicationForm.get('agreeTerms')?.setValue(false);
    
    // Open Bootstrap modal
    this.applicationModal.show();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.applicationForm.get(fieldName);
    return field ? (field.invalid && (field.dirty || field.touched)) : false;
  }

  submitApplication(): void {
    if (this.applicationForm.invalid) {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.applicationForm.controls).forEach(key => {
        const control = this.applicationForm.get(key);
        control?.markAsTouched();
      });
      return;
    }

    this.formSubmitting = true;
    this.formError = null;

    // Prepare the data to send
    const applicationData = {
      ...this.applicationForm.value,
      admissionNoticeSlug: this.admission.slug,
      collegeCourseSlug: this.admission.course.slug,
      collegeSlug: this.admission.college.collegeSlug
    };

    // Remove agreeTerms as it's not needed in API
    delete applicationData.agreeTerms;

    // Send application data to API
    this.http.post(`${environment.backendBaseV1}/admission`, applicationData)
      .subscribe({
        next: (response: any) => {
          this.formSubmitting = false;
          if (response.status) {
            this.formSubmitted = true;
          } else {
            this.formError = response.message || 'Failed to submit application. Please try again.';
          }
        },
        error: (err) => {
          this.formSubmitting = false;
          this.formError = 'An error occurred while submitting your application. Please try again later.';
          console.error('Error submitting application:', err);
        }
      });
  }
}