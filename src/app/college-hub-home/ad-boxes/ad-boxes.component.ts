import { Component, OnInit, OnDestroy } from '@angular/core';
import { AdService } from '../../services/ad.service';
import { Subscription, forkJoin, of } from 'rxjs';
import { finalize, map, catchError } from 'rxjs/operators';

interface Ad {
  creative: {
    redirectUrl: string;
    filePath: string;
    fileType: string;
    name: string;
  };
  placement: {
    placementType: string;
    dimension: string;
    orderIndex: number;
  };
  status: string;
}

@Component({
  selector: 'app-ad-boxes',
  templateUrl: './ad-boxes.component.html',
  styleUrls: ['./ad-boxes.component.scss']
})
export class AdBoxesComponent implements OnInit, OnDestroy {
  // This will be an array of length MAX_ADS where each slot is either Ad or null
  adBoxSlots: (Ad | null)[] = [];
  loading = true;
  private subscription: Subscription | null = null;
  
  private MAX_ADS = 4; // This will be set based on the response from the API

  constructor(private adService: AdService) {}

  ngOnInit(): void {
    // initialize all slots to null
    this.adBoxSlots = Array(this.MAX_ADS).fill(null);
    this.loadAds();
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  loadAds(): void {
    this.loading = true;

    this.subscription = this.adService.getHeaderPlacements()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: response => {
          const placements = response.data.content;
          this.MAX_ADS = response.data.totalElements;

          // initialize all slots to null
          this.adBoxSlots = Array(this.MAX_ADS).fill(null);

          // build an array of observables for each placement's current booking
          const calls = placements.map((pl: { id: number; orderIndex: number }) =>
            this.adService.getCurrentBooking(pl.id).pipe(
              map(res => ({ booking: res.data, placement: pl })),
              catchError(() => of(null))
            )
          );

          forkJoin<(typeof calls)[number][]>(calls).subscribe(results => {
            // reset slots
            this.adBoxSlots = Array(this.MAX_ADS).fill(null);

            results.forEach(item => {
              if (item?.booking?.status === 'APPROVED') {
                const slotIdx = item.placement.orderIndex - 1;
                if (slotIdx >= 0 && slotIdx < this.MAX_ADS) {
                  this.adBoxSlots[slotIdx] = {
                    creative: item.booking.creative,
                    placement: item.booking.placement,
                    status: item.booking.status
                  };
                }
              }
            });
          });
        },
        error: err => {
          console.error('Error fetching header placements:', err);
          // leave slots all null
        }
      });
  }

  trackByIndex(index: number, _item: Ad | null): number {
    return index;
  }
}
