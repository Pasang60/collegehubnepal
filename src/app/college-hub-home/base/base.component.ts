import { Component, AfterViewInit, OnInit, HostListener, ElementRef, Renderer2, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactUsService } from '../contact-us/contact-us.service';

export interface Course {
  id: number;
  name: string;
  code?: string;
  category?: string;
}

@Component({
  selector: 'app-base',
  templateUrl: './base.component.html',
  styleUrls: ['./base.component.scss']
})
export class BaseComponent implements OnInit, AfterViewInit, OnDestroy {
  private rightColumn!: HTMLElement;
  private rightColumnWrapper!: HTMLElement;

  isModalOpen: boolean = true;
  isFormOpen: boolean = false;
  formSubmitted: boolean = false;
  isSubmitting: boolean = false;
  submitError: string = '';
  
  // Course related properties
  courses: Course[] = [];
  isLoadingCourses: boolean = false;
  courseError: string = '';

  applicationForm: FormGroup;

  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
    private fb: FormBuilder,
    private service: ContactUsService 
  ) {
   this.applicationForm = this.fb.group({
  fullName: ['', [Validators.required, Validators.minLength(2)]],
  email: ['', [Validators.required, Validators.email]],
  phoneNumber: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
  courseSlug: ['', [Validators.required]]
});


  }

  ngOnInit(): void {
    this.isModalOpen = true;
    this.disableBodyScroll();
    this.loadCourses();
  }

  ngAfterViewInit(): void {
    this.initializeRightColumn();
    this.setRightColumnHeight();
  }

  ngOnDestroy(): void {
    this.enableBodyScroll();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.setRightColumnHeight();
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscapeKey(event: KeyboardEvent): void {
    if (this.isModalOpen) {
      this.closeModal();
    }
  }

  private initializeRightColumn(): void {
    this.rightColumn = this.el.nativeElement.querySelector('#right-column');
    this.rightColumnWrapper = this.el.nativeElement.querySelector('#right-column-wrapper');

    if (!this.rightColumn || !this.rightColumnWrapper) {
      console.error('Right column elements not found');
      return;
    }
  }

  private setRightColumnHeight(): void {
    if (this.rightColumn && this.rightColumnWrapper) {
      const wrapperHeight = this.rightColumnWrapper.offsetHeight;
      this.renderer.setStyle(this.rightColumn, 'max-height', `${wrapperHeight}px`);
    }
  }

  private disableBodyScroll(): void {
    this.renderer.addClass(document.body, 'no-scroll');
    this.renderer.setStyle(document.body, 'overflow', 'hidden');
  }

  private enableBodyScroll(): void {
    this.renderer.removeClass(document.body, 'no-scroll');
    this.renderer.removeStyle(document.body, 'overflow');
  }

  // Load courses from API
  private loadCourses(): void {
    this.isLoadingCourses = true;
    this.courseError = '';
    
    this.service.getCourses().subscribe({
      next: (response: any) => {
        // Map API response to Course interface
        this.courses = response.data.map((course: any, index: number) => ({
          id: index + 1, // Generate ID based on index (1-based)
          name: course.name,
          code: course.slug, // Use slug as code if needed
          category: course.board
        }));
        this.isLoadingCourses = false;
      },
      error: (error) => {
        this.courseError = 'Failed to load courses. Please try again.';
        this.isLoadingCourses = false;
        console.error('Error loading courses:', error);
      }
    });
  }

  openForm(): void {
    this.isFormOpen = true;
    this.applicationForm.reset();
    this.submitError = '';
    Object.keys(this.applicationForm.controls).forEach(field => {
      const control = this.applicationForm.get(field);
      control?.markAsUntouched();
    });
  }

  cancelForm(): void {
    this.isFormOpen = false;
    this.applicationForm.reset();
    this.submitError = '';
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isFormOpen = false;
    this.formSubmitted = false;
    this.submitError = '';
    this.enableBodyScroll();
    setTimeout(() => this.setRightColumnHeight(), 100);
  }

  closeModalOnOverlay(event: Event): void {
    this.closeModal();
  }

  onSubmit(): void {
  this.isSubmitting = true;
  this.submitError = '';

  if (this.applicationForm.invalid) {
    this.applicationForm.markAllAsTouched();
    this.isSubmitting = false;
    return;
  }

  const formData = this.applicationForm.value; // Will be in desired format

  this.service.sendpopup(formData).subscribe({
    next: () => {
      this.formSubmitted = true;
      this.isFormOpen = false;
      this.isSubmitting = false;
      setTimeout(() => {
        this.closeModal();
      }, 3000);
    },
    error: (err) => {
      this.submitError = err.error?.message || 'Something went wrong. Please try again.';
      this.isSubmitting = false;
    }
  });
}



  private getSelectedCourseName(): string {
    const selectedCourseId = this.applicationForm.get('courseId')?.value;
    const selectedCourse = this.courses.find(course => course.id.toString() === selectedCourseId);
    return selectedCourse ? selectedCourse.name : '';
  }

  // Retry loading courses
  retryCourseLoad(): void {
    this.loadCourses();
  }
}