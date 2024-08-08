import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Directive({
  selector: '[appStickyScroll]'
})
export class StickyScrollDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {
  }

  @HostListener('window:scroll') onWindowScroll() {
    const windowScroll = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    if (windowScroll > 0) {
      this.renderer.addClass(this.el.nativeElement, 'sticky-heading');
    } else {
      this.renderer.removeClass(this.el.nativeElement, 'sticky-heading');
    }
  }
}
