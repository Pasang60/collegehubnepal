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
    this.http.get<any>('https://api.collegehubnepal.com/api/v1/public/site-settings')
      .subscribe({
        next: (res) => {
          const settings = res.data;

          // Set dynamic title
          this.titleService.setTitle(`${settings.siteName} | Find best college for your future.`);

          // Set dynamic favicon with multiple methods
          this.setFaviconRobust(settings.siteLogo);
        },
        error: (error) => {
          console.error('Error fetching site settings:', error);
          // Fallback to default favicon if API fails
          this.setFaviconRobust('favicon.ico');
        }
      });
  }

  setFaviconRobust(iconUrl: string) {
    try {
      // Method 1: Remove ALL existing favicon-related elements
      const existingLinks = document.querySelectorAll([
        'link[rel="icon"]',
        'link[rel="shortcut icon"]',
        'link[rel="apple-touch-icon"]',
        'link[rel*="icon"]'
      ].join(','));
      
      existingLinks.forEach(link => {
        link.parentNode?.removeChild(link);
      });

      // Wait a bit to ensure removal
      setTimeout(() => {
        // Method 2: Create new favicon with strong cache busting
        const timestamp = new Date().getTime();
        const cacheBustedUrl = `${iconUrl}?v=${timestamp}&_=${Math.random()}`;

        // Create multiple link elements for maximum compatibility
        const linkTypes = [
          { rel: 'icon', type: 'image/png' },
          { rel: 'shortcut icon', type: 'image/png' },
          { rel: 'apple-touch-icon', type: 'image/png' }
        ];

        linkTypes.forEach(linkType => {
          const link = document.createElement('link');
          link.rel = linkType.rel;
          link.type = linkType.type;
          link.href = cacheBustedUrl;
          
          if (linkType.rel === 'apple-touch-icon') {
            link.setAttribute('sizes', '180x180');
          }

          document.head.appendChild(link);
        });

        // Method 3: Force favicon refresh using a trick
        this.forceFaviconRefresh(cacheBustedUrl);

      }, 100);

    } catch (error) {
      console.error('Error setting favicon:', error);
    }
  }

  private forceFaviconRefresh(iconUrl: string) {
    // Create a temporary link to force browser refresh
    const tempLink = document.createElement('link');
    tempLink.rel = 'icon';
    tempLink.href = 'data:image/x-icon;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQEAYAAABPYyMiAAAABmJLR0T///////8JWPfcAAAACXBIWXMAAABIAAAASABGyWs+AAAAF0lEQVRIx2NgGAWjYBSMglEwCkbBSAcACAAXAAItbQnWAAAAAElFTkSuQmCC';
    document.head.appendChild(tempLink);

    // Remove temp and add real favicon
    setTimeout(() => {
      if (tempLink.parentNode) {
        tempLink.parentNode.removeChild(tempLink);
      }
      
      const finalLink = document.createElement('link');
      finalLink.rel = 'icon';
      finalLink.type = 'image/png';
      finalLink.href = iconUrl;
      document.head.appendChild(finalLink);

      // Additional method: trigger a page refresh indicator (without actually refreshing)
      this.triggerFaviconUpdate(iconUrl);
    }, 50);
  }

  private triggerFaviconUpdate(iconUrl: string) {
    // Method 4: Use canvas to convert to data URL (ensures it's treated as new)
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = 32;
      canvas.height = 32;
      ctx?.drawImage(img, 0, 0, 32, 32);
      
      try {
        const dataUrl = canvas.toDataURL('image/png');
        
        // Remove existing and add data URL version
        const existingIcons = document.querySelectorAll('link[rel*="icon"]');
        existingIcons.forEach(icon => icon.remove());
        
        const link = document.createElement('link');
        link.rel = 'icon';
        link.type = 'image/png';
        link.href = dataUrl;
        document.head.appendChild(link);
        
      } catch (e) {
        // If canvas fails (CORS issues), fall back to direct URL
        console.warn('Canvas method failed, using direct URL');
        const link = document.createElement('link');
        link.rel = 'icon';
        link.href = iconUrl + '?v=' + Date.now();
        document.head.appendChild(link);
      }
    };
    
    img.onerror = () => {
      console.warn('Image load failed, using direct URL');
      const link = document.createElement('link');
      link.rel = 'icon';
      link.href = iconUrl + '?v=' + Date.now();
      document.head.appendChild(link);
    };
    
    img.src = iconUrl;
  }
}