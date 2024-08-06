import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NewsRoutingModule } from './news-routing.module';
import { NewsListComponent } from './news-list/news-list.component';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { NewsDetailComponent } from './news-detail/news-detail.component';


@NgModule({
  declarations: [
    NewsListComponent,
    NewsDetailComponent
  ],
  imports: [
    CommonModule,
    NewsRoutingModule,
    CollegeHubHomeModule
  ]
})
export class NewsModule { }
