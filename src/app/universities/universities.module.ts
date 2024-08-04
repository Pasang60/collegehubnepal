import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UniversitiesRoutingModule } from './universities-routing.module';
import { UniversityListComponent } from './university-list/university-list.component';


@NgModule({
  declarations: [
    UniversityListComponent
  ],
  imports: [
    CommonModule,
    UniversitiesRoutingModule
  ]
})
export class UniversitiesModule { }
