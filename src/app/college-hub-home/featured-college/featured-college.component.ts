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
          this.featuredCollege = response.data
            .slice(0, 10)
            .map((item: any) => ({
              name: item.name,
              slug: item.slug,
              location: item.location,
              imageUrl: item.imageUrl,
            }));
        }
      },
      error: (err) => {
        console.error('Failed to load featured colleges:', err);
      }
    });
  }

  view(){

  }
}


