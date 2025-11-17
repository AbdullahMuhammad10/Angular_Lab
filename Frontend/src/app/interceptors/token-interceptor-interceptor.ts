import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { AuthService } from '../../services/auth-service';
import { catchError, Observable, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';


@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService,    private router: Router
) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    // Get the token from the AuthService
    const token = this.authService.getToken();

    if (token) {
      // Clone the request and add the Authorization header
      // The format is 'Bearer ' + token, as specified in your OpenAPI security scheme
      const cloned = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      });

      return next.handle(cloned);
    }

    // If no token, or if it's the token request itself, just pass the original request
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {

          // Remove token if expired/invalid
          // this.authService.logout();

          // Redirect to login
          this.router.navigate(['/login']);

        }

        return throwError(() => error);
      })
    );
  }
}
