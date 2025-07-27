import { Component, OnInit } from '@angular/core';
import { CoursesAndCollegesService } from './courses-and-colleges.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-courses-and-colleges',
  templateUrl: './courses-and-colleges.component.html',
  styleUrls: ['./courses-and-colleges.component.scss']
})
export class CoursesAndCollegesComponent implements OnInit {
  coursesAndColleges: any[] = [];
  selectedCourse: any = null;
  questionData = {
    fullName: '',
    email: '',
    phone: '',
    message: ''
  };
  submissionStatus: 'success' | 'error' | null = null;
  submissionMessage: string = '';

  constructor(
    private service: CoursesAndCollegesService,
    private toast: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.service.getAllCoursesAndColleges().subscribe({
      next: (res) => {
        this.coursesAndColleges = res.data || res;
      },
      error: (err) => {
        console.error('Error fetching data', err);
        this.submissionStatus = 'error';
        this.submissionMessage = 'Failed to load courses and colleges.';
      }
    });
  }

  trackByCourse(index: number, item: any) {
    return item.slug || index;
  }

  trackByCollege(index: number, item: any) {
    return item.slug || index;
  }

  viewCollegeDetails(slug: string) {
    // Implement navigation or college details view logic
  }

  openQuestionModal(course: any) {
    this.selectedCourse = course;
    this.questionData = {
      fullName: '',
      email: '',
      phone: '',
      message: ''
    };
    this.submissionStatus = null;
    this.submissionMessage = '';
  }

  closeModal() {
    this.selectedCourse = null;
    this.submissionStatus = null;
    this.submissionMessage = '';
  }

  submitQuestion() {
    const payload = {
      fullName: this.questionData.fullName,
      email: this.questionData.email,
      phone: this.questionData.phone,
      message: this.questionData.message,
      courseSlug: this.selectedCourse.slug,
      collegeSlug: this.selectedCourse.colleges.map((college: any) => college.slug)
    };

    this.service.saveMultipleQuestions(payload).subscribe({
      next: (res) => {
        this.submissionStatus = 'success';
        this.toast.success('Send successfully');
        setTimeout(() => this.closeModal(), 1000);
      },
      error: (err) => {
        this.submissionStatus = 'error';
        this.toast.error('Send failed');
        if (err.error?.details) {
          this.submissionMessage += ` (${err.error.details})`;
        }
        console.error('Error submitting question:', err);
      }
    });
  }

viewMoreColleges(course: any = this.selectedCourse) {
  if (course && course.colleges && course.colleges.length > 0) {
    this.router.navigate(['/colleges-course'], { state: { course } });
  } else {
    console.error('No course or colleges available');
  }
}
}