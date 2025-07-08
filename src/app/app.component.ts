import { Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'college-hub-nepal';

  constructor(private http: HttpClient, private titleService: Title) {}

  ngOnInit() {
    this.http.get<any>('http://localhost:8089/api/v1/public/site-settings')
      .subscribe(res => {
        const settings = res.data;


        this.titleService.setTitle(`${settings.siteName} | Find best college for your future.`);

    
        this.setFavicon(settings.siteLogo);
      });
  }

  setFavicon(iconUrl: string) {
    let link: HTMLLinkElement = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'icon';
    link.href = iconUrl;
    document.getElementsByTagName('head')[0].appendChild(link);
  }
}
