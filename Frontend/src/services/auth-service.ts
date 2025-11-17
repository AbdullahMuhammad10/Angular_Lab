import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenKey = environment.tokenKey;

  constructor(private http: HttpClient) {}

  // A hypothetical method to simulate getting and storing the token
  public getTokenFromApi(): Observable<string> {
    // Assuming your API has a /api/token endpoint that returns the JWT string
    return this.http.get(`${environment.apiUrl}/token`, { responseType: 'text' }).pipe(
      map(token => {
        this.setToken(token);
        return token;
      })
    );
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  public removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  public isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
