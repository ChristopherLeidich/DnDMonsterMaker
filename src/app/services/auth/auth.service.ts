import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Observable, of } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { UserData } from '../../models/userdata.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'authToken';
  private isLoggedIn = false;

  constructor(private http: HttpClient) {
    // Initialize login state from localStorage
    this.isLoggedIn = !!localStorage.getItem(this.TOKEN_KEY);
  }

  // Keep this as the single login API entry point for the client
  login(username: string, password: string) {
    return this.http.post<{ token: string }>('http://localhost:3000/api/users/login', { username, password })
      .pipe(
        tap(response => {
          if (response?.token) {
            this.setToken(response.token);
          }
        })
      );
  }

  // Save token + derived info
  setToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
    try {
      const decoded: any = jwtDecode(token);
      if (decoded.role) {
        localStorage.setItem('role', decoded.role);
      }
      if (decoded.username) {
        localStorage.setItem('username', decoded.username);
      }
    } catch (err) {
      // ignore decode errors
      console.warn('Failed to decode token', err);
    }
    this.isLoggedIn = true;
  }

  // Returns an observable for the /me endpoint, or an observable of null if no token
  getCurrentUser(): Observable<UserData | null> {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) {
      return of(null);
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<UserData>('http://localhost:3000/api/users/me', { headers });
  }

  logout() {
    this.isLoggedIn = false;
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.clear();
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || !!localStorage.getItem(this.TOKEN_KEY);
  }
}
