
import { Component, input, output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivityType } from '../../models/activity-type.model';
import { Monitor } from '../../models/monitor.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-activity-form',
  styleUrl: './activity-form.scss',
  templateUrl: './activity-form.html',
})
export class ActivityForm {
  activityTypes = input<ActivityType[]>([]);
  monitors = input<Monitor[]>([]);

  accepted = output<void>();
  cancelled = output<void>();

  activityForm = new FormGroup({
    activityType: new FormControl<number | null>(
      null,
      Validators.required
    ),
    monitors: new FormControl<number[]>([], Validators.required),
  });

  requiredMonitorCount = 0;
  monitorIndexes: number[] = [];
  monitorSelections: (number | null)[] = [];

  onActivityTypeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const activityTypeId = Number(select.value);

    const selectedType = this.activityTypes().find(
      type => type.id === activityTypeId
    );

    this.requiredMonitorCount = selectedType
      ? selectedType['number-monitors']
      : 0;

    this.monitorIndexes = Array.from(
      { length: this.requiredMonitorCount },
      (_, index) => index
    );

    this.monitorSelections = Array(
      this.requiredMonitorCount
    ).fill(null);

    this.activityForm.controls.monitors.setValue([]);
  }

  onMonitorChange(index: number, event: Event): void {
    const select = event.target as HTMLSelectElement;

    this.monitorSelections[index] = select.value
      ? Number(select.value)
      : null;

    this.activityForm.controls.monitors.setValue(
      this.monitorSelections.filter(
        (id): id is number => id !== null
      )
    );
  }

  submitForm(): void {
    if (
      this.activityForm.invalid ||
      this.monitorSelections.some(id => id === null)
    ) {
      this.activityForm.markAllAsTouched();
      return;
    }

    this.accepted.emit();
  }
}
