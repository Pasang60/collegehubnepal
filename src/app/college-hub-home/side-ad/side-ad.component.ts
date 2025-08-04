import { Component, Input, OnInit } from '@angular/core';
import { AdService } from '../../services/ad.service';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize, map } from 'rxjs/operators';

export interface AdItem {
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
        // Dynamically set maxAds from API response
        if (response.data?.totalElements) {
          this.maxAds = response.data.totalElements;
        }
        
        const placements = response.data?.content || [];
        const slotCount = Math.min(placements.length, this.maxAds);

        // prepare empty slots
        const slots: (AdItem | null)[] = Array(slotCount).fill(null);

        // Process placements directly (no need for additional API calls)
        placements.forEach((placement: any) => {
          if (placement.creative) {
            const idx = placement.orderIndex - 1;
            if (idx >= 0 && idx < slotCount) {
              slots[idx] = {
                title: placement.creative.name,
                image: placement.creative.filePath,
                link: placement.creative.redirectUrl,
                altText: placement.creative.name
              };
            }
          }
        });

        this.adSlots = slots;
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
