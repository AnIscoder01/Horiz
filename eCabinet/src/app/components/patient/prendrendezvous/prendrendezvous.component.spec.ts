import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrendrendezvousComponent } from './prendrendezvous.component';

describe('PrendrendezvousComponent', () => {
  let component: PrendrendezvousComponent;
  let fixture: ComponentFixture<PrendrendezvousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrendrendezvousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrendrendezvousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
