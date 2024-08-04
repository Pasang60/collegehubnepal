import { Component } from '@angular/core';
import * as collegesData from '../../mock-data/colleges.json'

@Component({
  selector: 'app-courses-and-colleges',
  templateUrl: './courses-and-colleges.component.html',
  styleUrl: './courses-and-colleges.component.scss'
})
export class CoursesAndCollegesComponent {
  coursesAndColleges = collegesData;
  
}
