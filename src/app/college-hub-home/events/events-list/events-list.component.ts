import { Component, OnInit } from '@angular/core';
import { news } from '../../../../assets/mock-data/news.json';
import { Router } from '@angular/router';
import {EventService} from "../event.service";
import {EventDetail, Event} from "../event.model";
@Component({
  selector: 'app-events-list',
  templateUrl: './events-list.component.html',
  styleUrl: './events-list.component.scss'
})
export class EventsListComponent implements OnInit {
  // newsData = news;

  events: Event[] = [];
  loading: boolean = true;
  error: string | null = null;


  constructor(
    private router: Router,
    private eventService: EventService,
  ) { }

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.eventService.getEvents().subscribe({
      next: (events) => {
        this.events = events.data.content;
        this.loading = false;
        console.log('Events loaded successfully', this.events);
      },
      error: (err) => {
        console.error('Error fetching events', err);
        this.error = 'Failed to load events. Please try again later.';
        this.loading = false;
      }
    });
  }

  getNewsDetail(slug: string) {
    this.router.navigate([`/events/${slug}`]);
  }
}
