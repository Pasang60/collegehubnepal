import { Component, OnInit } from '@angular/core';
import { courses } from '../../../assets/mock-data/courses-and-colleges.json'
import { Router } from '@angular/router';

@Component({
  selector: 'app-courses-and-colleges',
  templateUrl: './courses-and-colleges.component.html',
  styleUrl: './courses-and-colleges.component.scss'
})
export class CoursesAndCollegesComponent implements OnInit {
  coursesAndColleges = courses;


  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {

  }

  viewCollegeDetails(slug: string){
    this.router.navigate([`/college/${slug}`]);
  }
}
