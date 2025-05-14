import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventService } from '../event.service';
import { EventDetail } from '../event.model';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss'
})
export class EventDetailComponent implements OnInit {
  eventDetail: EventDetail | null = null;
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');    if (slug) {
      this.fetchEventDetail(slug);
    } else {
      this.error = 'Invalid event slug.';
      this.loading = false;
    }
  }

  fetchEventDetail(slug: string): void {
    this.eventService.getEventBySlug(slug).subscribe({
      next: (event) => {
        this.eventDetail = event;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching event details', err);
        this.error = 'Failed to load event details. Please try again later.';
        this.loading = false;
      }
    });
  }
}
