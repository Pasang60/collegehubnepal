import { Component, OnInit } from '@angular/core';
import * as programs from '../../../assets/mock-data/programs.json';
import { Router } from '@angular/router';
import {ProgramsService} from "../programs.service";

@Component({
  selector: 'app-program-list',
  templateUrl: './program-list.component.html',
  styleUrl: './program-list.component.scss'
})
export class ProgramListComponent implements OnInit {
  programsData: any = (programs as any).default;
  // programsData: any;

  constructor(
    private router: Router,
    private programService: ProgramsService,
  ) {}

  ngOnInit() {
    this.fetchAllPrograms();
  }

  viewProgramDetails(slug: string): void {
    this.router.navigate([`/program/${slug}`]).then(r => r);
  }

  //fetch all programs
  fetchAllPrograms(): void {
    this.programService.getAllPrograms().subscribe({
      next: (response) => {
        this.programsData = response.data.content;
      },
      error: (error) => {
        console.error('Error fetching programs:', error);
      }
    });
  }

}
