import { Home } from './../core/home/home';
import { Router } from '@angular/router';
import { AuthService } from './../../services/auth-service';
import { Component } from '@angular/core';
import { RouteName, routes } from '../../app/app.routes';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private authService:AuthService, private  router:Router) {}
  login() {
    this.authService.getTokenFromApi().subscribe((response) => {
      this.router.navigate(['/',RouteName.HOME]);
    });
  }
}
