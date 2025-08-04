import { Component, OnInit, OnDestroy } from '@angular/core';
import { AdService } from '../../services/ad.service';
import { Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';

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
  // This will be an array of length maxAds where each slot is either Ad or null
  adBoxSlots: (Ad | null)[] = [];
  loading = true;
  private subscription: Subscription | null = null;
  
  maxAds = 4;  // will be set dynamically from API

  constructor(private adService: AdService) {}

  ngOnInit(): void {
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
          // Dynamically set maxAds from API response
          if (response.data?.totalElements) {
            this.maxAds = response.data.totalElements;
          }

          const placements = response.data?.content || [];
          const slotCount = Math.min(placements.length, this.maxAds);

          // Initialize all slots to null
          this.adBoxSlots = Array(slotCount).fill(null);

          // Process placements directly (no need for additional API calls)
          placements.forEach((placement: any) => {
            if (placement.creative) {
              const idx = placement.orderIndex - 1;
              if (idx >= 0 && idx < slotCount) {
                this.adBoxSlots[idx] = {
                  creative: {
                    redirectUrl: placement.creative.redirectUrl,
                    filePath: placement.creative.filePath,
                    fileType: placement.creative.fileType,
                    name: placement.creative.name
                  },
                  placement: {
                    placementType: placement.placementType,
                    dimension: placement.dimension,
                    orderIndex: placement.orderIndex
                  },
                  status: 'APPROVED' // Since it's already in the API response, it's approved
                };
              }
            }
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