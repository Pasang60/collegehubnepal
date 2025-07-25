import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollegesCourseComponent } from './colleges-course.component';

describe('CollegesCourseComponent', () => {
  let component: CollegesCourseComponent;
  let fixture: ComponentFixture<CollegesCourseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CollegesCourseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CollegesCourseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
