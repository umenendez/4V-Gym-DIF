import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav';

@Component({
  imports: [RouterOutlet, Header, BottomNavComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('4V-Gym');
}
