import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivitySlot } from './activity-slot';

describe('ActivitySlot', () => {
  let component: ActivitySlot;
  let fixture: ComponentFixture<ActivitySlot>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivitySlot],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivitySlot);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
