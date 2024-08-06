import { Component, OnInit } from '@angular/core';
import { colleges } from '../../mock-data/all-colleges.json';
import { Router } from '@angular/router';

@Component({
  selector: 'app-college-list',
  templateUrl: './college-list.component.html',
  styleUrl: './college-list.component.scss'
})
export class CollegeListComponent implements OnInit {
  collegeList = colleges;

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  viewCollegeDetails(collegeSlug: string): void {
    this.router.navigate([`/college/${collegeSlug}`]);
  }

}
