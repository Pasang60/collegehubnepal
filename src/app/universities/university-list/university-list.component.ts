import { Component, OnInit } from '@angular/core';
import { universities } from '../../mock-data/universities.json'
import { Router } from '@angular/router';

@Component({
  selector: 'app-university-list',
  templateUrl: './university-list.component.html',
  styleUrl: './university-list.component.scss'
})
export class UniversityListComponent implements OnInit {
  universitiesData = universities;

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  viewUniversityDetails(slug: string){
    this.router.navigate([`/university/${slug}`]);
  }

}
