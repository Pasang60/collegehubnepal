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

        // initialize empty slots
        this.adBoxSlots = Array(this.MAX_ADS).fill(null);

        placements.forEach((placement: any) => {
          const creative = placement.advertisementCreatives.find(
            (c: any) => c.adCreativeStatus === 'ACTIVE'
          );

          if (creative) {
            const slotIndex = placement.orderIndex - 1;
            if (slotIndex >= 0 && slotIndex < this.MAX_ADS) {
              this.adBoxSlots[slotIndex] = {
                creative,
                placement,
                status: creative.adCreativeStatus
              };
            }
          }
        });
      },
      error: err => {
        console.error('Error fetching header placements:', err);
      }
    });
}


  trackByIndex(index: number, _item: Ad | null): number {
    return index;
  }
}
