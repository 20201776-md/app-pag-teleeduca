import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedesMoviles } from './redes-moviles';

describe('RedesMoviles', () => {
  let component: RedesMoviles;
  let fixture: ComponentFixture<RedesMoviles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedesMoviles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedesMoviles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
