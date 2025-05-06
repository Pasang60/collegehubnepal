import {Component, OnInit} from '@angular/core';
import { programs } from '../../../assets/mock-data/programs-chips.json'
import {Router} from "@angular/router";
import {ProgramsService} from "../../programs/programs.service";
import {response} from "express";
import {error} from "@angular/compiler-cli/src/transformers/util";

@Component({
  selector: 'app-college-by-program',
  templateUrl: './college-by-program.component.html',
  styleUrl: './college-by-program.component.scss'
})
export class CollegeByProgramComponent implements OnInit{
  // programsData = programs
  programsData: any = [];

  constructor(
    private router: Router,
    private courseService: ProgramsService,
    ) {}

  navigateToProgram(): void {
    this.router.navigate(['/program']).then(r => r);
  }

  navigateToProgramDetails(slug: string): void {
    this.router.navigate([`/program/${slug}`]).then(r => r);
  }

  //fetch 15 programs
  fetchAllPrograms(): void {
    this.courseService.getAllPrograms(0, 15).subscribe({
      next: (response) => {
        if (response.status && response.data) {
          this.programsData = response.data.content;
        } else {
          console.error('Unexpected response format:', response);
        }
      },
      error: (error) => {
        console.error('Error fetching programs:', error);
      }
    });

  }

  ngOnInit(): void {
    this.fetchAllPrograms();
  }
}
