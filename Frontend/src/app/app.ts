import { routes, RouteName } from './app.routes';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from '../components/core/nav/nav';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Angular System Management');
  protected readonly RouteName = RouteName;
}
