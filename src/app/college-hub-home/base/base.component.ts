import {
  Component,
  AfterViewInit,
  OnInit,
  HostListener,
  ElementRef,
  Renderer2,
  OnDestroy
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactUsService } from '../contact-us/contact-us.service';

export interface Course {
  id: number;
  name: string;
  code?: string;
  slug: string;
  board: string;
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
  filteredCourses: Course[] = [];
  isLoadingCourses: boolean = false;
  courseError: string = '';
  isDropdownOpen: boolean = false;
  courseSearch: string = '';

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

  @HostListener('window:resize')
  onResize(): void {
    this.setRightColumnHeight();
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.isModalOpen) {
      this.closeModal();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const dropdown = this.el.nativeElement.querySelector('.searchable-dropdown');
    if (this.isDropdownOpen && dropdown && !dropdown.contains(event.target)) {
      this.isDropdownOpen = false;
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

  private loadCourses(): void {
    this.isLoadingCourses = true;
    this.courseError = '';

    this.service.getCourses().subscribe({
      next: (response: any) => {
        this.courses = response.data.map((course: any, index: number) => ({
          id: index + 1,
          name: course.name,
          code: course.slug,
          slug: course.slug,
          board: course.board,
          category: course.board
        }));
        this.filteredCourses = [...this.courses];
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
    this.courseSearch = '';
    this.filterCourses();
    Object.keys(this.applicationForm.controls).forEach(field => {
      const control = this.applicationForm.get(field);
      control?.markAsUntouched();
    });
  }

  cancelForm(): void {
    this.isFormOpen = false;
    this.applicationForm.reset();
    this.submitError = '';
    this.courseSearch = '';
    this.isDropdownOpen = false;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.isFormOpen = false;
    this.formSubmitted = false;
    this.submitError = '';
    this.courseSearch = '';
    this.isDropdownOpen = false;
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

    const formData = this.applicationForm.value;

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

  retryCourseLoad(): void {
    this.loadCourses();
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
    if (this.isDropdownOpen) {
      setTimeout(() => {
        const input = this.el.nativeElement.querySelector('.dropdown-input');
        input?.focus();
      }, 0);
    }
  }

  filterCourses(): void {
    const searchTerm = this.courseSearch.toLowerCase().trim();
    if (!searchTerm) {
      this.filteredCourses = [...this.courses];
    } else {
      this.filteredCourses = this.courses.filter(course =>
        course.name.toLowerCase().includes(searchTerm) ||
        course.board.toLowerCase().includes(searchTerm) ||
        course.slug.toLowerCase().includes(searchTerm)
      );
    }
  }

  selectCourse(course: Course): void {
    this.applicationForm.patchValue({ courseSlug: course.slug });
    this.courseSearch = course.name;
    this.isDropdownOpen = false;
    this.filterCourses();
  }

  clearCourseSelection(): void {
    this.applicationForm.patchValue({ courseSlug: '' });
    this.courseSearch = '';
    this.filterCourses();
    const input = this.el.nativeElement.querySelector('.dropdown-input');
    input?.focus();
  }
}