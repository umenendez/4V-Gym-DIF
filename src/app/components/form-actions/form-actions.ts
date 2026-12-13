import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-form-actions',
  imports: [],
  templateUrl: './form-actions.html',
  styleUrl: './form-actions.scss',
})
export class FormActions {
  acceptLabel = input<string>('ACEPTAR');
  cancelLabel = input<string>('CANCELAR');

  accepted = output<void>();
  cancelled = output<void>();
}