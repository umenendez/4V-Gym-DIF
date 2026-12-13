import { Component, input, output, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Monitor } from '../../models/monitor.model';
import { Avatar } from '../avatar/avatar';
import { FormActions } from '../form-actions/form-actions';

@Component({
  selector: 'app-monitor-form',
  imports: [ReactiveFormsModule, Avatar, FormActions],
  templateUrl: './monitor-form.html',
  styleUrl: './monitor-form.scss',
})
export class MonitorForm {
  // Si llega un monitor, el formulario es de edición; si no, de creación
  monitor = input<Monitor | null>(null);

  accepted = output<Monitor>();
  cancelled = output<void>();

  submitted = signal(false);
  monitorForm!: FormGroup;

  ngOnInit() {
    const editing = this.monitor();

    this.monitorForm = new FormGroup({
      name: new FormControl(editing ? editing.name : '', Validators.required),
      email: new FormControl(editing ? editing.email : '', [
        Validators.required,
        Validators.email,
      ]),
      phone: new FormControl(editing ? editing.phone : '', Validators.required),
    });
  }

  get name() {
    return this.monitorForm.get('name');
  }
  get email() {
    return this.monitorForm.get('email');
  }
  get phone() {
    return this.monitorForm.get('phone');
  }

  sendMonitor() {
    this.submitted.set(true);

    if (this.monitorForm.invalid) {
      return;
    }

    const editing = this.monitor();

    this.accepted.emit(
      new Monitor(
        this.monitorForm.value.name!,
        this.monitorForm.value.email!,
        this.monitorForm.value.phone!,
        '',
        editing ? editing.id : undefined
      )
    );
  }
}