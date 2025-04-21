import { Component, OnInit } from '@angular/core';
import * as colleges from '../../../assets/mock-data/all-colleges.json';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';
import {CollegeService} from "../college.service";

@Component({
  selector: 'app-college-list',
  templateUrl: './college-list.component.html',
  styleUrl: './college-list.component.scss'
})
export class CollegeListComponent implements OnInit {
  collegeList: any;

  constructor(
    private router: Router,
    private searchService: SearchService,
    private collegeService: CollegeService
  ) { }

  ngOnInit(): void {
    this.getAllColleges();
  }

  getAllColleges(): void {
    this.collegeService.getAllColleges().subscribe((response: any) => {
      if (response.status) {
        this.collegeList = response.data.content;
      } else {
        console.error('Failed to fetch college list:', response.message);
      }
    });
  }

  viewCollegeDetails(collegeSlug: string): void {
    this.router.navigate([`/college/${collegeSlug}`]);
  }

}
