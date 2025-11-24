import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Telecomunicaciones } from './telecomunicaciones';

describe('Telecomunicaciones', () => {
  let component: Telecomunicaciones;
  let fixture: ComponentFixture<Telecomunicaciones>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Telecomunicaciones]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Telecomunicaciones);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
