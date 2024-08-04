import { Component } from '@angular/core';
import * as CollegeList from '../../mock-data/colleges.json';

@Component({
  selector: 'app-college-list',
  templateUrl: './college-list.component.html',
  styleUrl: './college-list.component.scss'
})
export class CollegeListComponent {
  collegeList = CollegeList.colleges;

}
