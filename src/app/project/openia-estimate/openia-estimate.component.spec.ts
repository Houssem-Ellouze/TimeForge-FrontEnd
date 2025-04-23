import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpeniaEstimateComponent } from './openia-estimate.component';

describe('OpeniaEstimateComponent', () => {
  let component: OpeniaEstimateComponent;
  let fixture: ComponentFixture<OpeniaEstimateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpeniaEstimateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpeniaEstimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
