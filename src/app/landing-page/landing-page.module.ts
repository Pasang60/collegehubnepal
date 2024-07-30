import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LandingPageRoutingModule } from './landing-page-routing.module';
import { BaseComponent } from './base/base.component';
import { HeaderAdComponent } from './header-ad/header-ad.component';
import { FeaturedCollegeComponent } from './featured-college/featured-college.component';
import { CoursesAndCollegesComponent } from './courses-and-colleges/courses-and-colleges.component';
import { CollegeByProgramComponent } from './college-by-program/college-by-program.component';
import { FooterAdComponent } from './footer-ad/footer-ad.component';
import { FooterComponent } from './footer/footer.component';
import { SideAdComponent } from './side-ad/side-ad.component';
import { AdBoxesComponent } from './ad-boxes/ad-boxes.component';
import { HeaderComponent } from './header/header.component';


@NgModule({
  declarations: [
    BaseComponent,
    HeaderAdComponent,
    FeaturedCollegeComponent,
    CoursesAndCollegesComponent,
    CollegeByProgramComponent,
    FooterAdComponent,
    FooterComponent,
    SideAdComponent,
    AdBoxesComponent,
    HeaderComponent
  ],
  imports: [
    CommonModule,
    LandingPageRoutingModule
  ]
})
export class LandingPageModule { }
