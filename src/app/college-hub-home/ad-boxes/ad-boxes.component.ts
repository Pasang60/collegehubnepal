import { Component } from '@angular/core';
import { AdService } from '../../services/ad.service';

@Component({
  selector: 'app-ad-boxes',
  templateUrl: './ad-boxes.component.html',
  styleUrl: './ad-boxes.component.scss'
})
export class AdBoxesComponent {
  adBoxData: any[] = [];
ad: any;

  constructor(private adBoxService: AdService) {}

  ngOnInit(): void {
    this.adBoxService.getAdBoxData().subscribe((data) => {
      this.adBoxData = data;
    });
  }
}
