import { Component } from '@angular/core';
import { IconButton } from '../../components/icon-button/icon-button';
import { Popup } from '../../components/popup/popup';

@Component({
  imports: [IconButton, Popup],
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
