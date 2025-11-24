import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Microondas } from './microondas';

describe('Microondas', () => {
  let component: Microondas;
  let fixture: ComponentFixture<Microondas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Microondas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Microondas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
