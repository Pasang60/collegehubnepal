import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CollegeService } from '../college.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

interface GalleryItem {
  mediaType: string;
  url: string;
  caption?: string;
}

@Component({
  selector: 'app-college-detail',
  templateUrl: './college-detail.component.html',
  styleUrls: ['./college-detail.component.scss']
})
export class CollegeDetailComponent implements OnInit {
  collegeDetail: any = {};
  parsedIntroHtml: string = '';
  errorMessage: string = '';
  
  selectedImage: GalleryItem | null = null;
  currentImageIndex: number = 0;
  
  enquiryForm: any;
  courses: any[] = [];
  isSubmitting = false;
  submissionSuccess = false;
  formErrorMessage = '';
  safeMapLink: SafeResourceUrl | null = null;
  
  // For gallery section
  galleryItems: GalleryItem[] = [];
  showGallerySection = false;

  constructor(
    private route: ActivatedRoute,
    private collegeService: CollegeService,
    private modalService: NgbModal,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer,
  ) { }

  ngOnInit(): void {
    this.getCollegeDetails();
    this.initForm();
  }

  getCollegeDetails(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.collegeService.getCollegeBySlug(slug).subscribe({
        next: (response: any) => {
          if (response.status) {
            this.collegeDetail = response.data;

            // Parse introduction
            try {
              const intro = JSON.parse(this.collegeDetail.introduction);
              this.parsedIntroHtml = intro?.description?.data || '';
            } catch (error) {
              this.parsedIntroHtml = this.collegeDetail.introduction || '';
            }

            // Sanitize embedded iframe map if provided as HTML
            if (this.collegeDetail.mapLink) {
              const parser = new DOMParser();
              const doc = parser.parseFromString(this.collegeDetail.mapLink, 'text/html');
              const iframeElement = doc.querySelector('iframe');
              const src = iframeElement?.getAttribute('src');
              if (src) {
                this.safeMapLink = this.sanitizer.bypassSecurityTrustResourceUrl(src);
              } else {
                this.safeMapLink = this.sanitizer.bypassSecurityTrustResourceUrl(this.collegeDetail.mapLink);
              }
            }

            // Set up gallery items if available
            if (this.collegeDetail.galleries && this.collegeDetail.galleries.length > 0) {
              this.galleryItems = this.collegeDetail.galleries;
              this.showGallerySection = this.galleryItems.length > 0;
            }

            // Use the courses that come with the college detail response
            if (this.collegeDetail.courseResponse && this.collegeDetail.courseResponse.length > 0) {
              this.courses = this.collegeDetail.courseResponse;
            } else {
              // No courses in response, try to fetch them separately
              this.getCollegeCourses(slug);
            }
          } else {
            this.errorMessage = response.message || 'Failed to fetch college details';
          }
        },
        error: () => {
          this.errorMessage = 'An error occurred while fetching college details';
        }
      });
    } else {
      this.errorMessage = 'College slug not provided';
    }
  }


  initForm(): void {
    this.enquiryForm = this.fb.group({
      fullName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      courseSlug: [null, [Validators.required]],
      collegeSlug: [null],
      message: [''],
    });
  }

  openEnquiryForm(content: any): void {
    // Reset form and states
    this.enquiryForm.reset({
      // Pre-fill college slug when opening the form
      collegeSlug: this.collegeDetail.slug
    });
    this.submissionSuccess = false;
    this.formErrorMessage = '';
    
    this.modalService.open(content, {
      centered: true,
      size: 'lg'
    });
  }

  onSubmit(): void {
    if (this.enquiryForm.invalid) {
      this.markFormGroupTouched(this.enquiryForm);
      return;
    }

    this.isSubmitting = true;
    const formData = {
      ...this.enquiryForm.value,
      // Ensure course slug is correctly set
      courseSlug: this.enquiryForm.get('courseSlug').value,
      collegeSlug: this.collegeDetail.slug 
    };

    // Submit the enquiry
    this.collegeService.submitEnquiry(formData).subscribe({
      next: (response: any) => {
        this.isSubmitting = false;
        if (response.status) {
          this.submissionSuccess = true;
          this.enquiryForm.reset();
        } else {
          this.formErrorMessage = response.message || 'Failed to submit application';
        }
      },
      error: (error) => {
        this.isSubmitting = false;
        this.formErrorMessage = error.message || 'An error occurred while submitting application';
      }
    });
  }

  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
  
  // Method to fetch courses by college slug
  getCollegeCourses(slug: string): void {
    // First try to get college ID from the detail response
    if (this.collegeDetail && this.collegeDetail.id) {
      this.collegeService.getCoursesByCollegeId(this.collegeDetail.id).subscribe({
        next: (response: any) => {
          if (response.status) {
            this.courses = response.data;
          } else {
            this.formErrorMessage = 'Failed to load courses';
          }
        },
        error: () => {
          this.formErrorMessage = 'An error occurred while loading courses';
        }
      });
    }
  }
  
  openImageModal(content: any, index: number): void {
    this.currentImageIndex = index;
    this.selectedImage = this.galleryItems[index];
    
    this.modalService.open(content, {
      centered: true,
      size: 'lg',
      windowClass: 'gallery-modal',
      backdrop: 'static'
    });
  }
  
  navigateImage(direction: 'prev' | 'next'): void {
    if (direction === 'prev') {
      this.currentImageIndex = this.currentImageIndex === 0 ? 
        this.galleryItems.length - 1 : this.currentImageIndex - 1;
    } else {
      this.currentImageIndex = this.currentImageIndex === this.galleryItems.length - 1 ? 
        0 : this.currentImageIndex + 1;
    }
    
    this.selectedImage = this.galleryItems[this.currentImageIndex];
  }
}