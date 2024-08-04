import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-base',
  templateUrl: './base.component.html',
  styleUrl: './base.component.scss'
})
export class BaseComponent implements OnInit, AfterViewInit {
  leftColumn!: HTMLElement;
  rightColumn!: HTMLElement;

  constructor() { }

  ngOnInit(): void { }

  ngAfterViewInit(): void {
    this.leftColumn = document.getElementById('leftColumn')!;
    this.rightColumn = document.getElementById('rightColumn')!;

    this.leftColumn.addEventListener('scroll', this.onScroll.bind(this));
    this.rightColumn.addEventListener('scroll', this.onScroll.bind(this));
  }

  onScroll(): void {
    const rightColumnHeight = this.rightColumn.scrollHeight;
    const rightColumnScrollTop = this.rightColumn.scrollTop;
    const rightColumnClientHeight = this.rightColumn.clientHeight;

    const leftColumnHeight = this.leftColumn.scrollHeight;
    const leftColumnScrollTop = this.leftColumn.scrollTop;
    const leftColumnClientHeight = this.leftColumn.clientHeight;

    if (rightColumnScrollTop + rightColumnClientHeight < rightColumnHeight) {
      this.leftColumn.scrollTop = rightColumnScrollTop;
    } else if (leftColumnScrollTop + leftColumnClientHeight < leftColumnHeight) {
      this.rightColumn.scrollTop = leftColumnScrollTop;
    } else {
      this.leftColumn.scrollTop = leftColumnScrollTop;
      this.rightColumn.scrollTop = rightColumnScrollTop;
    }
  }

}
