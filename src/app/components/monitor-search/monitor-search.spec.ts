import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorSearch } from './monitor-search';

describe('MonitorSearch', () => {
  let component: MonitorSearch;
  let fixture: ComponentFixture<MonitorSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
