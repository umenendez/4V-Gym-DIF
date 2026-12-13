import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonitorForm } from './monitor-form';

describe('MonitorForm', () => {
  let component: MonitorForm;
  let fixture: ComponentFixture<MonitorForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonitorForm],
    }).compileComponents();

    fixture = TestBed.createComponent(MonitorForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
