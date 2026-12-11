import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorCarousel } from './monitor-carousel';

describe('MonitorCarousel', () => {
  let component: MonitorCarousel;
  let fixture: ComponentFixture<MonitorCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorCarousel],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorCarousel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
