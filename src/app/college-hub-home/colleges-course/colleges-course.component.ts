import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-colleges-course',
  templateUrl: './colleges-course.component.html',
  styleUrls: ['./colleges-course.component.scss']
})
export class CollegesCourseComponent implements OnInit {
  course: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Retrieve course data from router state
    this.course = this.router.getCurrentNavigation()?.extras.state?.['course'] || history.state?.course || null;
    if (!this.course) {
      console.error('No course data found');
      this.router.navigate(['/']);
    }
  }

  trackByCollege(index: number, item: any) {
    return item.slug || index;
  }

  visitCollege(slug: string) {
    if (slug) {
      this.router.navigate([`/college/${slug}`]);
    } else {
      console.error('No slug provided for college');
    }
  }

  goBack() {
    this.router.navigate(['/courses']);
  }
}