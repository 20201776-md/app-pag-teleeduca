import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Satelite } from './satelite';

describe('Satelite', () => {
  let component: Satelite;
  let fixture: ComponentFixture<Satelite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Satelite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Satelite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
