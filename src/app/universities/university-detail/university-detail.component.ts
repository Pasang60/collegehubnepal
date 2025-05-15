import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { UniversityService } from '../university.service';

@Component({
  selector: 'app-university-detail',
  templateUrl: './university-detail.component.html',
  styleUrls: ['./university-detail.component.scss']
})
export class UniversityDetailComponent implements OnInit {
  boardData: any = null;
  safeDescription: SafeHtml | null = null;
  safeMapUrl: SafeHtml | null = null;

  constructor(
    private universityService: UniversityService,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.fetchBoardData(slug);
    } else {
      console.error('Slug not found in the URL');
    }
  }

  private fetchBoardData(slug: string): void {
    this.universityService.getBoardBySlug(slug).subscribe({
      next: (response) => {
        if (response.status) {
          this.boardData = response.data;
          this.safeDescription = this.sanitizer.bypassSecurityTrustHtml(this.boardData.description);
          this.safeMapUrl = this.sanitizer.bypassSecurityTrustHtml(this.boardData.mapUrl); // Updated here
        }
      },
      error: (err) => {
        console.error('Error fetching board data:', err);
      }
    });
  }
}
