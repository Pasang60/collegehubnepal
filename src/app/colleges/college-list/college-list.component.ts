import { Component, OnInit } from '@angular/core';
import * as colleges from '../../../assets/mock-data/all-colleges.json';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';

@Component({
  selector: 'app-college-list',
  templateUrl: './college-list.component.html',
  styleUrl: './college-list.component.scss'
})
export class CollegeListComponent implements OnInit {
  collegeList: any = (colleges as any).default;

  constructor(
    private router: Router,
    private searchService: SearchService
  ) { }

  ngOnInit(): void {
  }

  viewCollegeDetails(collegeSlug: string): void {
    this.router.navigate([`/college/${collegeSlug}`]);
  }

}
