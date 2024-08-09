import { Component, AfterViewInit, OnInit, HostListener, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-base',
  templateUrl: './base.component.html',
  styleUrls: ['./base.component.scss']
})
export class BaseComponent implements OnInit, AfterViewInit {
  private rightColumn!: HTMLElement;
  private rightColumnWrapper!: HTMLElement;

  constructor(
    private renderer: Renderer2,
    private el: ElementRef
  ) { }

  ngOnInit(): void { }

  ngAfterViewInit(): void {
    this.rightColumn = this.el.nativeElement.querySelector('#right-column');
    this.rightColumnWrapper = this.el.nativeElement.querySelector('#right-column-wrapper');

    if (!this.rightColumn || !this.rightColumnWrapper) {
      console.error('One or more elements not found');
      return;
    }

    this.setRightColumnHeight();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.setRightColumnHeight();
  }

  private setRightColumnHeight(): void {
    const wrapperHeight = this.rightColumnWrapper.offsetHeight;
    this.renderer.setStyle(this.rightColumn, 'max-height', `${wrapperHeight}px`);
  }
}