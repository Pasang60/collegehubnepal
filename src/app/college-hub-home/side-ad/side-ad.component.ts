import { Component } from '@angular/core';
import { sideAds } from '../../../assets/mock-data/side-ads.json';
import { AdService } from '../../services/ad.service';

@Component({
  selector: 'app-side-ad',
  templateUrl: './side-ad.component.html',
  styleUrl: './side-ad.component.scss'
})
export class SideAdComponent {

  adBoxData: any[] = [];
  ad: any;
  
    constructor(private adService: AdService) {}
  
    ngOnInit(): void {
      this.adService.getSidebarAdBoxData().subscribe((data) => {
        this.adBoxData = data;
      });
    }

}
