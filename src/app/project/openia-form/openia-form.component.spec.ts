import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpeniaFormComponent } from './openia-form.component';

describe('OpeniaFormComponent', () => {
  let component: OpeniaFormComponent;
  let fixture: ComponentFixture<OpeniaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpeniaFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpeniaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
