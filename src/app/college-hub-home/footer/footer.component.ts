import { Component } from '@angular/core';
import { SiteConfigService } from "../../services/site_config.service";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  configuration$ = this.siteCfg.config$;
  currentYear: number = new Date().getFullYear();

  constructor(private siteCfg: SiteConfigService) {}
}
