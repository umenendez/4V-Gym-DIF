import { Component, input, output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Activity } from '../../models/activity.model';
import { ActivityNew } from '../../models/activity-new.model';
import { ActivityType } from '../../models/activity-type.model';
import { Monitor } from '../../models/monitor.model';
import { FormActions } from '../form-actions/form-actions';

@Component({
  imports: [ReactiveFormsModule, FormActions],
  selector: 'app-activity-form',
  styleUrl: './activity-form.scss',
  templateUrl: './activity-form.html',
})
export class ActivityForm {
  activityTypes = input<ActivityType[]>([]);
  monitors = input<Monitor[]>([]);

  // Si llega una actividad, el formulario es de edición; si no, de creación
  activity = input<Activity | null>(null);

  // Fecha y hora del bloque elegido, ya en formato yyyy-MM-ddTHH:mm:ss
  dateStart = input<string>('');
  dateEnd = input<string>('');

  accepted = output<ActivityNew>();
  cancelled = output<void>();

  activityForm!: FormGroup;
  monitorControls = signal<FormControl[]>([]);
  errorMessage = signal('');

  ngOnInit() {
    const editing = this.activity();

    this.activityForm = new FormGroup({
      activityType: new FormControl(
        editing ? String(editing.activity_type.id) : '',
        Validators.required
      ),
    });

    if (editing) {
      const ids = editing.monitors.map(monitor => monitor.id!);
      this.createMonitorControls(editing.activity_type.id, ids);
    }
  }

  onTypeChange(event: Event) {
    const typeId = Number((event.target as HTMLSelectElement).value);
    this.createMonitorControls(typeId, []);
  }

  // Un select de monitor por cada monitor que necesita el tipo de actividad
  private createMonitorControls(typeId: number, selectedIds: number[]) {
    const type = this.activityTypes().find(item => item.id === typeId);
    const count = type ? type['number-monitors'] : 0;

    const controls: FormControl[] = [];

    for (let i = 0; i < count; i++) {
      const value = i < selectedIds.length ? String(selectedIds[i]) : '';
      controls.push(new FormControl(value, Validators.required));
    }

    this.monitorControls.set(controls);
  }

  sendActivity() {
    if (this.activityForm.invalid) {
      this.errorMessage.set('Selecciona un tipo de actividad');
      return;
    }

    const controls = this.monitorControls();

    if (controls.some(control => control.invalid)) {
      this.errorMessage.set('Selecciona todos los monitores');
      return;
    }

    const monitorIds = controls.map(control => Number(control.value));
    const repeated = monitorIds.some((id, index) => monitorIds.indexOf(id) !== index);

    if (repeated) {
      this.errorMessage.set('Un monitor no puede repetirse en la misma actividad');
      return;
    }

    this.errorMessage.set('');

    const editing = this.activity();

    this.accepted.emit(
      new ActivityNew(
        Number(this.activityForm.value.activityType),
        monitorIds,
        this.dateStart(),
        this.dateEnd(),
        editing ? editing.id : undefined
      )
    );
  }
}
