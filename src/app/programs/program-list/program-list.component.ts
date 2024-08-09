import { Component, OnInit } from '@angular/core';
import * as programs from '../../../assets/mock-data/programs.json';
import { Router } from '@angular/router';

@Component({
  selector: 'app-program-list',
  templateUrl: './program-list.component.html',
  styleUrl: './program-list.component.scss'
})
export class ProgramListComponent implements OnInit {
  programsData: any = (programs as any).default;

  constructor(
    private router: Router
  ) {}

  ngOnInit() {}

  viewProgramDetails(slug: string): void {
    this.router.navigate([`/program/${slug}`]);
  }

}
