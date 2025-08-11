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
        const data = res.data || res;
        this.coursesAndColleges = (data || [])
          .map((course: any) => {
            // Remove duplicate colleges by slug
            const uniqueCollegesMap = new Map();
            (course.colleges || []).forEach((college: any) => {
              if (college && college.slug && !uniqueCollegesMap.has(college.slug)) {
                uniqueCollegesMap.set(college.slug, college);
              }
            });
            return {
              ...course,
              colleges: Array.from(uniqueCollegesMap.values()).slice(0, 10)
            };
          })
          // Only keep courses with at least one college
          .filter((course: any) => course.colleges && course.colleges.length > 0);
      },
      error: (err) => {
        console.error('Error fetching data', err);
        this.submissionStatus = 'error';
        this.submissionMessage = 'Failed to load courses and colleges.';
        this.toast.error(this.submissionMessage);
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
    this.router.navigate(['/college', slug]);
  }

  openQuestionModal(course: any) {
    // Initialize selectedCourse with a shallow copy of colleges
    this.selectedCourse = {
      ...course,
      colleges: course.colleges ? [...course.colleges] : []
    };
    this.questionData = {
      fullName: '',
      email: '',
      phone: '',
      message: ''
    };
    this.submissionStatus = null;
    this.submissionMessage = '';
  }

  removeCollege(college: any) {
    // Remove the college from the selectedCourse.colleges array
    this.selectedCourse.colleges = this.selectedCourse.colleges.filter(
      (c: any) => c.slug !== college.slug
    );
  }

  closeModal() {
    this.selectedCourse = null;
    this.submissionStatus = null;
    this.submissionMessage = '';
  }

  submitQuestion() {
    // Use all colleges in selectedCourse.colleges
    const selectedCollegeSlugs = this.selectedCourse.colleges.map((college: any) => college.slug);

    // Validate that at least one college is selected
    if (selectedCollegeSlugs.length === 0) {
      this.submissionStatus = 'error';
      this.submissionMessage = 'Please select at least one college.';
      this.toast.error(this.submissionMessage);
      return;
    }

    const payload = {
      fullName: this.questionData.fullName,
      email: this.questionData.email,
      phone: this.questionData.phone,
      message: this.questionData.message,
      courseSlug: this.selectedCourse.slug,
      collegeSlug: selectedCollegeSlugs
    };

    console.log('Submitting payload:', payload); // Debugging: Check the payload

    this.service.saveMultipleQuestions(payload).subscribe({
      next: (res) => {
        this.submissionStatus = 'success';
        this.submissionMessage = 'Question submitted successfully!';
        this.toast.success(this.submissionMessage);
        setTimeout(() => this.closeModal(), 1000);
      },
      error: (err) => {
        this.submissionStatus = 'error';
        this.submissionMessage = 'Failed to submit question.';
        if (err.error?.details) {
          this.submissionMessage += ` (${err.error.details})`;
        }
        this.toast.error(this.submissionMessage);
        console.error('Error submitting question:', err);
      }
    });
  }

  viewMoreColleges(course: any = this.selectedCourse) {
    if (course && course.colleges && course.colleges.length > 0) {
      this.router.navigate(['/colleges-course'], { state: { course } });
    } else {
      console.error('No course or colleges available');
      this.toast.error('No colleges available for this course.');
    }
  }
}
