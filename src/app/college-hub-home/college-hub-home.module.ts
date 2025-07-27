import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollegeHubHomeRoutingModule} from './college-hub-home-routing.module';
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
import { TitleHeaderComponent } from './title-header/title-header.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { NewsAndNoticesComponent } from './news-and-notices/news-and-notices.component';
import { NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { SyncScrollDirective } from './directives/sync-scroll.directive';
import { StickyScrollDirective } from './directives/sticky-scroll.directive';
import { CollegesCourseComponent } from './colleges-course/colleges-course.component';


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
    HeaderComponent,
    TitleHeaderComponent,
    SearchBarComponent,
    NewsAndNoticesComponent,
    ContactUsComponent,
    AboutUsComponent,
    SyncScrollDirective,
    StickyScrollDirective,
    CollegesCourseComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    CollegeHubHomeRoutingModule,
    NgbTooltipModule,
    CarouselModule,
    ReactiveFormsModule
  ],
  exports: [
    TitleHeaderComponent,
    HeaderComponent,
    AdBoxesComponent,
    SideAdComponent,
    FooterComponent,
  ]
})
export class CollegeHubHomeModule { }
