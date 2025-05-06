import { Component, OnInit } from '@angular/core';
import { courses } from '../../../assets/mock-data/courses-and-colleges.json'
import { Router } from '@angular/router';
import {CoursesAndCollegesService} from "./courses-and-colleges.service";

@Component({
  selector: 'app-courses-and-colleges',
  templateUrl: './courses-and-colleges.component.html',
  styleUrl: './courses-and-colleges.component.scss'
})
export class CoursesAndCollegesComponent implements OnInit {
  // coursesAndColleges = courses;
  coursesAndColleges: any = [];

  trackByCourse(index: number, course: any): string {
    return course.slug;
  }

  trackByCollege(index: number, college: any): string {
    return college.slug;
  }

  constructor(
    private router: Router,
    private coursesAndCollegesService: CoursesAndCollegesService,
  ) { }

  ngOnInit(): void {
    this.fetchAllCoursesAndColleges();
  }

  viewCollegeDetails(slug: string){
    this.router.navigate([`/college/${slug}`]);
  }

  fetchAllCoursesAndColleges(): void {
    this.coursesAndCollegesService.getAllCoursesAndColleges().subscribe({
      next: (response) => {
        if (response.status && response.data) {
          this.coursesAndColleges = response.data;
        } else {
          console.error('Unexpected response format:', response);
        }
      },
      error: (error) => {
        console.error('Error fetching courses and colleges:', error);
      }
    });
  }
}
