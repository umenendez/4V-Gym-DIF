import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-monitors',
  styleUrl: './monitors.scss',
  templateUrl: './monitors.html',
})
export class Monitors {
  showPopup = true;

  closePopup() {
    this.showPopup = false;
  }
}
