import { Component, OnInit } from '@angular/core';
import * as universities from '../../../assets/mock-data/universities.json'
import { Router } from '@angular/router';
import {UniversityService} from "../university.service";
@Component({
  selector: 'app-university-list',
  templateUrl: './university-list.component.html',
  styleUrl: './university-list.component.scss'
})
export class UniversityListComponent implements OnInit {
  // universitiesData: any = (universities as any).default;
  universitiesData: any = [];


  constructor(
    private router: Router,
    private universitiesService: UniversityService
  ) { }

  ngOnInit(): void {
    this.fetchUniversities();
  }

  fetchUniversities() {
    this.universitiesService.getAllBoards().subscribe({
      next: (response: any) => {
        if (response.status) {
          this.universitiesData = response.data.content;
        } else {
          // Handle error case
          console.error('Error fetching universities:', response.message);
        }
      },
      error: (err) => {
        // Handle HTTP error
        console.error('HTTP error:', err);
      }
    });
  }

  viewUniversityDetails(slug: string) {
    this.router.navigate([`/university/${slug}`]);
  }

}
