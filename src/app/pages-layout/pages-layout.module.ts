import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PagesLayoutRoutingModule } from './pages-layout-routing.module';
import { BaseComponent } from './base/base.component';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { NotFoundComponent } from './not-found/not-found.component';


@NgModule({
  declarations: [
    BaseComponent,
    NotFoundComponent
  ],
  imports: [
    CommonModule,
    PagesLayoutRoutingModule,
    CollegeHubHomeModule
  ],
  exports: [
    BaseComponent
  ]
})
export class PagesLayoutModule { }
