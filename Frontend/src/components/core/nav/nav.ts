import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteName } from '../../../app/app.routes';

@Component({
  selector: 'app-nav',
  imports: [RouterLink],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  protected readonly RouteName = RouteName;
}
