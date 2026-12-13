import { Component, OnInit, input, output } from '@angular/core';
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
export class MonitorForm implements OnInit {
  // Si llega un monitor, el formulario es de edición; si no, de creación
  monitor = input<Monitor | null>(null);

  accepted = output<Monitor>();
  cancelled = output<void>();

  monitorForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{9}$/),
    ]),
  });

  ngOnInit(): void {
    const monitor = this.monitor();

    if (monitor) {
      this.monitorForm.setValue({
        name: monitor.name,
        email: monitor.email,
        phone: monitor.phone,
      });
    }
  }

  submitForm(): void {
    if (this.monitorForm.invalid) {
      this.monitorForm.markAllAsTouched();
      return;
    }

    const value = this.monitorForm.value;

    this.accepted.emit(
      new Monitor(
        value.name!.trim(),
        value.email!.trim(),
        value.phone!,
        '',
        this.monitor()?.id
      )
    );
  }
}