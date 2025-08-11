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
  filteredNewsList: any[] = [];
  searchTerm: string = '';

  constructor(
    private newsService: NewsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getAllNews();
  }

  getAllNews(page: number = 0, size: number = 15): void {
    this.newsService.getAllNews(page, size).subscribe({
      next: (response: any) => {
        if (response.status && response.data?.content) {
          this.newsList = response.data.content;
          this.filteredNewsList = [...this.newsList]; // Initialize filtered list
        } else {
          // Handle error case
          console.error('Error fetching news:', response.message);
        }
      },
      error: (err) => {
        // Handle HTTP error
        console.error('HTTP error:', err);
      }
    });
  }

  viewNews(slug: string) {
    this.router.navigate([`/news/${slug}`]);
  }

  onImageError(event: any) {
    event.target.src = '/assets/images/placeholder.webp';
  }

  onSearch() {
    if (!this.searchTerm.trim()) {
      this.filteredNewsList = [...this.newsList];
    } else {
      this.filteredNewsList = this.newsList.filter(news =>
        news.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        news.excerpt.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }
}
