import { Component, Input, OnInit } from '@angular/core';
import { AdService } from '../../services/ad.service';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize, map } from 'rxjs/operators';

export interface AdItem {
  id: string;
  title: string;
  image: string;
  link: string;
  altText: string;
}

@Component({
  selector: 'app-side-ad',
  templateUrl: './side-ad.component.html',
  styleUrls: ['./side-ad.component.scss']
})
export class SideAdComponent implements OnInit {
  @Input() maxAds = 15;       // maximum number of slots
  @Input() adHeight = 150;
  @Input() adWidth = '100%';

  // each element is either an AdItem or null (for placeholder)
  adSlots: (AdItem | null)[] = [];
  loading = true;
  error = false;

  constructor(private adService: AdService) {}

  ngOnInit(): void {
    this.loadAds();
  }

  private loadAds(): void {
  this.loading = true;
  this.error = false;

  this.adService.getSidebarPlacements()
    .pipe(finalize(() => (this.loading = false)))
    .subscribe({
      next: (response: any) => {
        // Dynamically set maxAds from API if available
        if (response.data?.totalElements) {
          this.maxAds = response.data.totalElements;
        }
        const placements = response.data?.content || [];
        const slotCount = Math.min(placements.length, this.maxAds);

        // prepare empty slots
        const slots: (AdItem | null)[] = Array(slotCount).fill(null);

        // build one Observable per placement
        const calls = placements.slice(0, slotCount).map((pl: { id: string; orderIndex: number }) =>
          this.adService.getCurrentBooking(Number(pl.id)).pipe(
            map(res => ({ booking: res.data, placement: pl })),
            catchError(() => of(null))
          )
        );

        forkJoin<(null | { booking: any; placement: any })[]>(calls).subscribe((results: (null | { booking: any; placement: any })[]) => {
          results.forEach((item: null | { booking: any; placement: any }) => {
            if (item?.booking?.status === 'APPROVED') {
              const idx = item.placement.orderIndex - 1;
              if (idx >= 0 && idx < slotCount) {
                const creative = item.booking.creative;
                slots[idx] = {
                  id: item.booking.bookingId.toString(),
                  title: creative.name,
                  image: creative.filePath,
                  link: creative.redirectUrl,
                  altText: creative.name
                };
              }
            }
          });

          this.adSlots = slots;
        });
      },
      error: err => {
        console.error('Error loading sidebar placements:', err);
        this.error = true;
      }
    });
}

  trackByIndex(i: number): number {
    return i;
  }
}
