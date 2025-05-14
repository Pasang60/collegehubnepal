import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventsRoutingModule } from './events-routing.module';
import { EventsListComponent } from './events-list/events-list.component';
import { CollegeHubHomeModule } from '../college-hub-home.module';
import { EventDetailComponent } from './event-detail/event-detail.component';


@NgModule({
  declarations: [
    EventsListComponent,
    EventDetailComponent
  ],
  imports: [
    CommonModule,
    EventsRoutingModule,
    CollegeHubHomeModule
  ]
})
export class EventsModule { }
