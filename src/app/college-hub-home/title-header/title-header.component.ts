import { Component } from '@angular/core';
import {SiteConfigService} from "../../services/site_config.service";

@Component({
  selector: 'app-title-header',
  templateUrl: './title-header.component.html',
  styleUrl: './title-header.component.scss'
})
export class TitleHeaderComponent {
  configuration$ = this.siteCfg.config$;

  constructor(private siteCfg: SiteConfigService) {

  }
}
