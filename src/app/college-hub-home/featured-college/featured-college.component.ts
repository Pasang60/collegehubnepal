import { Component } from '@angular/core';

@Component({
  selector: 'app-featured-college',
  templateUrl: './featured-college.component.html',
  styleUrl: './featured-college.component.scss'
})
export class FeaturedCollegeComponent {
  featuredCollege = {
    collegeName: 'Aadim National College',
    slug: 'aadim-national-college',
    collegeDescription: 'Aadim National College is a private college located in the heart of the city. The college is known for its excellent faculty and state-of-the-art infrastructure.',
    collegeRating: 4.5,
    collegeLocation: 'Kathmandu, Nepal',
    collegeImage: 'assets/images/aadim.jpg'
  };

  constructor() { }

}
