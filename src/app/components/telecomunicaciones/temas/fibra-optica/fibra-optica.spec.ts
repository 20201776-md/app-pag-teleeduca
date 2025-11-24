import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FibraOptica } from './fibra-optica';

describe('FibraOptica', () => {
  let component: FibraOptica;
  let fixture: ComponentFixture<FibraOptica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FibraOptica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FibraOptica);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
