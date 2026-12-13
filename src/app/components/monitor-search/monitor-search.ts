import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-monitor-search',
  styleUrl: './monitor-search.scss',
  templateUrl: './monitor-search.html',
})
export class MonitorSearch {
  searchText = input<string>('');
  searchChanged = output<string>();

  onInput(event: Event) {
    this.searchChanged.emit((event.target as HTMLInputElement).value);
  }
}