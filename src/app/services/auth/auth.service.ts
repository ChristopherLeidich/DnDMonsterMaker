import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { Observable, of, throwError } from 'rxjs';
import { tap, map, catchError } from 'rxjs/operators';
import { UserData } from '../../models/userdata.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  readonly TOKEN_KEY = 'authToken';
  readonly currentUserSignal = signal<UserData | null>(null);

  constructor(private http: HttpClient) {
    // Initialize from localStorage on app startup
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        this.currentUserSignal.set({
          id: decoded.id,
          username: decoded.username,
          email: decoded.email,
          role: decoded.role,
          profile: decoded.profile
        } as UserData);
      } catch (err) {
        console.warn('Failed to decode stored token', err);
        this.logout();
      }
    }
  }

  login(username: string, password: string): Observable<{ token: string; user: UserData }> {
    return this.http.post<{ token: string; user: UserData }>(
      'http://localhost:3000/api/users/login',
      { username, password }
    ).pipe(
      tap(response => {
        if (response?.token) {
          this.setToken(response.token);
          if (response.user) {
            this.currentUserSignal.set(response.user);
          }
        }
      }),
      catchError((err: HttpErrorResponse) => {
        console.error('Login error:', err);
        return throwError(() => err);
      })
    );
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    try {
      const decoded: any = jwtDecode(token);
      this.currentUserSignal.set({
        id: decoded.id,
        username: decoded.username,
        email: decoded.email,
        role: decoded.role,
        profile: decoded.profile
      });
    } catch (err) {
      console.warn('Failed to decode token', err);
    }
  }

  getCurrentUser(): Observable<UserData | null> {
    const token = localStorage.getItem(this.TOKEN_KEY);
    if (!token) {
      return of(null);
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<UserData>('http://localhost:3000/api/users/me', { headers })
      .pipe(
        tap(user => this.currentUserSignal.set(user)),
        catchError(() => of(null))
      );
  }

  // Expose the current user signal
  get currentUserSignal$() {
    return this.currentUserSignal;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  logout(): void {
    this.currentUserSignal.set(null);
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem('role');
    localStorage.removeItem('username');
  }

  // Clear auth on browser close (sessionStorage as fallback)
  ngOnDestroy(): void {
    this.logout();
  }
}