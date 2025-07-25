import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CollegesRoutingModule } from './colleges-routing.module';
import { CollegeListComponent } from './college-list/college-list.component';
import { CollegeDetailComponent } from './college-detail/college-detail.component';
import { PagesLayoutModule } from '../pages-layout/pages-layout.module';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { ReactiveFormsModule } from '@angular/forms';
import { SearchBarComponent } from '../college-hub-home/search-bar/search-bar.component';


@NgModule({
  declarations: [
    CollegeListComponent,
    CollegeDetailComponent,

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CollegesRoutingModule,
    PagesLayoutModule,
    CollegeHubHomeModule
  ]
})
export class CollegesModule { }
