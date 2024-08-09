import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UniversitiesRoutingModule } from './universities-routing.module';
import { UniversityListComponent } from './university-list/university-list.component';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { UniversityDetailComponent } from './university-detail/university-detail.component';


@NgModule({
  declarations: [
    UniversityListComponent,
    UniversityDetailComponent
  ],
  imports: [
    CommonModule,
    UniversitiesRoutingModule,
    CollegeHubHomeModule
  ]
})
export class UniversitiesModule { }
