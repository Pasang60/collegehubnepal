import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdmissionsRoutingModule } from './admissions-routing.module';
import { CollegeHubHomeModule } from '../college-hub-home/college-hub-home.module';
import { PagesLayoutModule } from '../pages-layout/pages-layout.module';
import { AdmissionListComponent } from './admission-list/admission-list.component';
import { AdmissionDetailComponent } from './admission-detail/admission-detail.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AdmissionListComponent,
    AdmissionDetailComponent
  ],
  imports: [
    CommonModule,
    AdmissionsRoutingModule,
    PagesLayoutModule,
    ReactiveFormsModule,
    CollegeHubHomeModule
  ]
})
export class AdmissionsModule { }
