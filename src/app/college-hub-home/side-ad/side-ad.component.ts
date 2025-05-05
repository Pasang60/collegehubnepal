import { Component, Input, OnInit } from '@angular/core';
import { AdService } from '../../services/ad.service';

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
  @Input() maxAds = 10; // Maximum number of ads to display
  @Input() adHeight = 150; // Dynamic height for ads
  @Input() adWidth = '100%'; // Dynamic width for ads

  adItems: AdItem[] = [];
  loading = true;
  error = false;

  constructor(private adService: AdService) {}

  ngOnInit(): void {
    this.loadAds();
  }

  loadAds(): void {
    this.loading = true;
    this.adService.getSidebarAdBoxData().subscribe({
      next: (data: AdItem[]) => {
        this.adItems = data.slice(0, this.maxAds); // Limit ads to maxAds
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading ads:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }

  trackById(index: number, item: AdItem): string {
    return item.id;
  }
}