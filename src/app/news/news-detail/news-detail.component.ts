import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../news.service';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.component.html',
  styleUrl: './news-detail.component.scss'
})
export class NewsDetailComponent implements OnInit {
  news: any;
  slug: string = '';

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slugParam = params.get('slug');
      if (slugParam) {
        this.slug = slugParam;
        this.fetchNewsDetail();
      }
    });
  }

  fetchNewsDetail(): void {
    this.newsService.getNewsDetail(this.slug).subscribe({
      next: (res) => {
        if (res?.status && res?.data) {
          this.news = res.data;
        }
      },
      error: (err) => {
        console.error('Failed to fetch news detail:', err);
        // Optionally show a message or redirect
      }
    });
  }
}