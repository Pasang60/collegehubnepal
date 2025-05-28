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
        const placements = response.data?.content || [];
        const slotCount = Math.min(placements.length, this.maxAds);

        const slots: (AdItem | null)[] = Array(slotCount).fill(null);

        placements.slice(0, slotCount).forEach((placement: any) => {
          const idx = placement.orderIndex - 1;
          if (
            placement.advertisementCreatives &&
            placement.advertisementCreatives.length > 0
          ) {
            const creative = placement.advertisementCreatives[0];
            if (creative.adCreativeStatus === 'ACTIVE') {
              slots[idx] = {
                id: creative.id.toString(),
                title: creative.name,
                image: creative.filePath,
                link: creative.redirectUrl,
                altText: creative.name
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