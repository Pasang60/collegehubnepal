import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { NewsService } from '../../news/news.service';

@Component({
  selector: 'app-news-and-notices',
  templateUrl: './news-and-notices.component.html',
  styleUrls: ['./news-and-notices.component.scss']
})
export class NewsAndNoticesComponent implements OnInit {
  newsItems: { title: string; slug: string; thumbnail: string; excerpt: string }[] = [];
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

  constructor(private router: Router, private newsService: NewsService) { }

  ngOnInit(): void {
    this.newsService.getAllNews(0, 10).subscribe(res => {
      this.newsItems = res.data.content; // Keep the whole object for slug and title
    });
  }

  onNewsClick(slug: string): void {
    this.router.navigate(['/news', slug]);
  }
}
