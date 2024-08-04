import { Component } from '@angular/core';
import * as Universities from '../../mock-data/universities.json'

@Component({
  selector: 'app-university-list',
  templateUrl: './university-list.component.html',
  styleUrl: './university-list.component.scss'
})
export class UniversityListComponent {
  universities = Universities.universities;

}
