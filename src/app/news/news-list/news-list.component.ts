import { Component, OnInit } from '@angular/core';
import { NewsService } from '../news.service';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent implements OnInit {
  newsList: any[] = [];

  constructor(private service: NewsService) {}

  ngOnInit(): void {
    this.fetchAllNews();
  }

 fetchAllNews(page: number = 0, size: number = 10): void {
    this.service.getAllNews(page, size).subscribe({
      next: (response) => {
        if (response.status && response.data?.content?.length) {
          this.newsList = response.data.content.map((item: any) => ({
            title: item.title,
            image: item.thumbnail,           // Already a full URL
            description: item.excerpt,
            date: new Date()                 // Replace with actual date if backend provides one
          }));
        } else {
          this.newsList = []; // Handle empty data gracefully
        }
      },
      error: (err) => {
        console.error('Error fetching news:', err);
      }
    });
  }
}

