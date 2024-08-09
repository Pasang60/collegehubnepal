import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
})
export class AboutUsComponent implements OnInit {
  companyName = 'College Hub Nepal';
  foundingYear = '2024';

  constructor() { }

  ngOnInit(): void { }
}