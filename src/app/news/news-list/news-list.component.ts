import { Component, OnInit } from '@angular/core';
import { NewsService } from '../news.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent implements OnInit {
  newsList: any[] = [];

  constructor(
    private newsService: NewsService,
    private router: Router
  ) { }

  ngOnInit() {
    this.getAllNews();
  }

  getAllNews(page: number = 0, size: number = 15): void {
    this.newsService.getAllNews(page, size).subscribe((response) => {
      if (response.status && response.data?.content) {
        this.newsList = response.data.content;
      }
    });
  }

 viewNews(slug: string) {
  this.router.navigate(['/news', slug]);
}

 
}

