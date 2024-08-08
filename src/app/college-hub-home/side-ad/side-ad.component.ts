import { Component } from '@angular/core';
import { sideAds } from '../../../assets/mock-data/side-ads.json';

@Component({
  selector: 'app-side-ad',
  templateUrl: './side-ad.component.html',
  styleUrl: './side-ad.component.scss'
})
export class SideAdComponent {
  sideAdsData = sideAds;

}
