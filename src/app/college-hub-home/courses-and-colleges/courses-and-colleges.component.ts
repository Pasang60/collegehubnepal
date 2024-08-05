import { Component, OnInit } from '@angular/core';
import { courses } from '../../mock-data/courses-and-colleges.json'

@Component({
  selector: 'app-courses-and-colleges',
  templateUrl: './courses-and-colleges.component.html',
  styleUrl: './courses-and-colleges.component.scss'
})
export class CoursesAndCollegesComponent implements OnInit {
  coursesAndColleges = courses;


  constructor(
  ) { }

  ngOnInit(): void {
    
  }
}
