import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProgramsRoutingModule } from './programs-routing.module';
import { ProgramListComponent } from './program-list/program-list.component';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { ProgramDetailComponent } from './program-detail/program-detail.component';


@NgModule({
  declarations: [
    ProgramListComponent,
    ProgramDetailComponent
  ],
  imports: [
    CommonModule,
    ProgramsRoutingModule,
    CollegeHubHomeModule
  ]
})
export class ProgramsModule { }
