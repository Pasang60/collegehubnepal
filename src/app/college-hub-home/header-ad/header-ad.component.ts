import { Component, OnInit } from '@angular/core';
import { SiteConfigService } from '../../services/site_config.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header-ad',
  standalone:false,
  templateUrl: './header-ad.component.html',
  styleUrls: ['./header-ad.component.scss']
})
export class HeaderAdComponent implements OnInit {
  siteBannerUrl: string | null = null;

  constructor(private service: SiteConfigService, private router: Router) {}

  ngOnInit(): void {
    this.service.config$.subscribe(config => {
      this.siteBannerUrl = config.siteBanner;
    });
  }
}