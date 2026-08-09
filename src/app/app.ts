import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardGrid } from './card-grid/card-grid';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CardGrid],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('marketplace');
}