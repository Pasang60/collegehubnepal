import { Component } from '@angular/core';
import { adBox } from '../../../assets/mock-data/ad-box.json';

@Component({
  selector: 'app-ad-boxes',
  templateUrl: './ad-boxes.component.html',
  styleUrl: './ad-boxes.component.scss'
})
export class AdBoxesComponent {
  adBoxData = adBox;
}
