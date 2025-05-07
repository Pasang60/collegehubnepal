import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CollegeService } from '../college.service';

@Component({
  selector: 'app-college-detail',
  templateUrl: './college-detail.component.html',
  styleUrls: ['./college-detail.component.scss']
})
export class CollegeDetailComponent implements OnInit {
  collegeDetail: any = {};
  parsedIntroHtml: string = '';

  errorMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private collegeService: CollegeService
  ) { }

  ngOnInit(): void {
    this.getCollegeDetails();
  }

  getCollegeDetails(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    if (slug) {
      this.collegeService.getCollegeBySlug(slug).subscribe({
        next: (response: any) => {
          if (response.status) {
            this.collegeDetail = response.data;
            const intro = JSON.parse(this.collegeDetail.introduction);
            this.parsedIntroHtml = intro?.description?.data || '';
          } else {
            this.errorMessage = response.message || 'Failed to fetch college details';
          }
    
        },
        error: () => {
          this.errorMessage = 'An error occurred while fetching college details';
    
        }
      });
    } else {
      this.errorMessage = 'College slug not provided';
    
    }
  }
}
