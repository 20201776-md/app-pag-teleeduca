import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioEnlace } from './radio-enlace';

describe('RadioEnlace', () => {
  let component: RadioEnlace;
  let fixture: ComponentFixture<RadioEnlace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioEnlace]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadioEnlace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
