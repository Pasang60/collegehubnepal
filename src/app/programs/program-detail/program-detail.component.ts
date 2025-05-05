import { Component, OnInit } from '@angular/core';
import { ProgramsService } from '../programs.service';
import {Router} from "@angular/router";

@Component({
  selector: 'app-program-detail',
  templateUrl: './program-detail.component.html',
  styleUrl: './program-detail.component.scss'
})
export class ProgramDetailComponent implements OnInit {
  programData: any = null;

  slug: string | null = null;
  otherPrograms: any[] = [];

  constructor(
    private programService: ProgramsService,
    private router: Router
  ) {
    const url = window.location.href;
    const urlParts = url.split('/');
    this.slug = urlParts[urlParts.length - 1];
  }

  ngOnInit() {
    this.fetchProgramDetails(this.slug);
    this.fetchOtherPrograms();
  }

  fetchProgramDetails(slug: string | null): void {
    if (slug) {
      this.programService.getProgramBySlug(slug).subscribe({
        next: (response) => {
          this.programData = response.data;
        },
        error: (error) => {
          console.error('Error fetching program details:', error);
        }
      });
    } else {
      console.error('No slug provided for fetching program details.');
    }
  }

  fetchOtherPrograms(): void {
    this.programService.getAllPrograms().subscribe({
      next: (response) => {
        this.otherPrograms = response.data.content.filter((program: any) => program.slug !== this.slug);
      },
      error: (error) => {
        console.error('Error fetching other programs:', error);
      }
    });
  }

  viewProgramDetails(slug: string): void {
    this.router.navigate([`/program/${slug}`]).then(
      () => {
        this.fetchProgramDetails(slug);
        window.scrollTo(0, 0);
      }
    );
  }
}
