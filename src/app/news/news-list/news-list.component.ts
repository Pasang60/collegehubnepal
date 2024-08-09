import { Component, OnInit } from '@angular/core';
import { news } from '../../../assets/mock-data/news.json';
import { Router } from '@angular/router';
@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent implements OnInit {
  newsData = news;

  constructor(
    private router: Router
  ) { }

  ngOnInit() { }

  getNewsDetail(slug: string) {
    this.router.navigate([`/news/${slug}`]);
  }
}
