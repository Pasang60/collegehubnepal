import { Injectable } from "@angular/core";
import { shareReplay, map } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment.development";

interface SiteInfo {
  siteName: string;
  siteLogo: string;
  siteBanner: string;
  slogan: string;
  siteDescription: string;
  address: string;
  email: string;
  phoneNumbers: string[];
  facebookLink: string;
  twitterLink: string;
  instagramLink: string;
  youtubeLink: string;
  linkedinLink: string;
  siteUrl: string;
}

@Injectable({ providedIn: 'root' })
export class SiteConfigService {
  private apiUrl = environment.apiBaseUrl;

  /** Memoized stream – reused by header & footer */
  readonly config$ = this.http
    .get<{ data: SiteInfo }>(`${this.apiUrl}/public/site-settings`)
    .pipe(
      map(response => response.data), // Extract the `data` property
      shareReplay(1)
    );

  constructor(private http: HttpClient) {}
}


