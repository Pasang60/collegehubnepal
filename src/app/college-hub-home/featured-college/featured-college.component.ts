import { Component, OnInit } from '@angular/core';
import { FeaturedService } from '../../services/featured.service';

@Component({
  selector: 'app-featured-college',
  templateUrl: './featured-college.component.html',
  styleUrl: './featured-college.component.scss'
})
export class FeaturedCollegeComponent  implements OnInit {

  featuredCollege: any[] = [];

  constructor(private service: FeaturedService) {}

  ngOnInit(): void {
    this.fetchFeaturedColleges();
  }

  fetchFeaturedColleges(): void {
    this.service.getFeaturedCollege()
      .subscribe({
        next: (response) => {
          if (response.status && response.data) {
            this.featuredCollege = response.data.map((item: any) => ({
              collegeName: item.collegeName,
              slug: item.slug,
              collegeLocation: item.address,
              collegeDescription: item.description || 'No description available',
              collegeImage: item.coverImage || 'assets/images/default-college.jpg',
              collegeRating: item.rating || 4.5  // fallback rating if not provided
            }));
          }
        },
        error: (err) => {
          console.error('Failed to load featured colleges:', err);
        }
      });
  }
}


