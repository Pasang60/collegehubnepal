import { Component, OnInit, OnDestroy } from '@angular/core';
import { AdService } from '../../services/ad.service';
import { Subscription } from 'rxjs';
import { finalize } from 'rxjs/operators';

interface Ad {
  creative: {
    redirectUrl: string;
    filePath: string;
    name: string;
  };
  placement: {
    placementType: string;
    dimension: string;
  };
  status: string;
}

@Component({
  selector: 'app-ad-boxes',
  templateUrl: './ad-boxes.component.html',
  styleUrls: ['./ad-boxes.component.scss']
})
export class AdBoxesComponent implements OnInit, OnDestroy {
  adBoxData: Ad[] = [];
  loading = true;
  private subscription: Subscription | null = null;
  
  // Maximum number of ads to display
  readonly MAX_ADS = 4;
  
  constructor(private adService: AdService) {}

  ngOnInit(): void {
    this.loadAds();
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  loadAds(): void {
    this.loading = true;
    this.subscription = this.adService.getAdBoxData()
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (response) => {
          // Filter for header ads that are approved
          const headerAds = response.data.content.filter(
            (ad: Ad) => ad.placement.placementType === 'HEADER' && 
                       ad.status === 'APPROVED' 
                      //  &&
                      //  ad.placement.dimension === '300x80'
          );
          
          // Take only the first 4 ads
          this.adBoxData = headerAds.slice(0, this.MAX_ADS);
        },
        error: (error) => {
          console.error('Error loading header ads:', error);
          this.adBoxData = [];
        }
      });
  }

  /**
   * Returns the appropriate class for responsive behavior based on position
   */
  getBreakpointClass(index: number): string {
    return `ad-position-${index + 1}`;
  }

  /**
   * Creates placeholders to fill the grid if we have fewer than 4 ads
   */
  getPlaceholders(): any[] {
    const placeholderCount = this.MAX_ADS - this.adBoxData.length;
    return placeholderCount > 0 ? new Array(placeholderCount) : [];
  }
}