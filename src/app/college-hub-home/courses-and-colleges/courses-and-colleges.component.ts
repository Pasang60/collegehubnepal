import { Component, OnInit } from '@angular/core';
import { CoursesAndCollegesService } from './courses-and-colleges.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-courses-and-colleges',
  standalone: false,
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

  constructor(private service: CoursesAndCollegesService,private toast:ToastrService) {}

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
    // Create a single payload with all college slugs in a list
    const payload = {
      fullName: this.questionData.fullName,
      email: this.questionData.email,
      phone: this.questionData.phone,
      message: this.questionData.message,
      courseSlug: this.selectedCourse.slug,
      collegeSlug: this.selectedCourse.colleges.map((college: any) => college.slug)
    };

    // Debug: Log the payload to verify courseSlug and collegeSlug
    // console.log('Submitting payload:', payload);

    // Send POST request to the save-multiple endpoint
    this.service.saveMultipleQuestions(payload).subscribe({
      next: (res) => {
        this.submissionStatus = 'success';
         this.toast.success('Send successfully');
        // this.submissionMessage = 'Your question has been submitted successfully!';
        setTimeout(() => this.closeModal(), 2000); // Close modal after 2 seconds
      },
      error: (err) => {
        this.submissionStatus = 'error';
        this.toast.error('Send failed');
        // this.submissionMessage = err.error?.message || 'Failed to submit your question. Please try again.';
        if (err.error?.details) {
          this.submissionMessage += ` (${err.error.details})`; 

        }
        console.error('Error submitting question:', err);
      }
    });
  }
}