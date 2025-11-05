import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LsitrendezvousComponent } from './lsitrendezvous.component';

describe('LsitrendezvousComponent', () => {
  let component: LsitrendezvousComponent;
  let fixture: ComponentFixture<LsitrendezvousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LsitrendezvousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LsitrendezvousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
