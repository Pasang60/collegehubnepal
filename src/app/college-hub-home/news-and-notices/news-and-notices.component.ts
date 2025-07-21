import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-news-and-notices',
  templateUrl: './news-and-notices.component.html',
  styleUrls: ['./news-and-notices.component.scss']
})
export class NewsAndNoticesComponent {
  newsItems = [
    'Entrance exam  notice for BScCSIT, BIT, BCA, BBA  coming soon',
    'New courses available for summer semester',
    'Campus job fair next week',
    'Library extended hours during finals'
  ];

  newsSlider: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 1000,
    autoplay: true,
    autoplayTimeout: 2000,
    autoplaySpeed: 7000,
    autoplayHoverPause: true,
    slideTransition: 'linear',
    responsive: {
      0: { items: 1 },
      400: { items: 1 },
      740: { items: 2 },
      940: { items: 3 }
    },
    nav: false
  };

  constructor(private router: Router) { }

  onNewsClick():void{
    this.router.navigate(['/news']);
  }
}