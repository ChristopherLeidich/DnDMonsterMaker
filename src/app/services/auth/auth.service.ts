import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, tap, switchMap } from 'rxjs';
import { UserData, LoginResponse } from '../../models/userdata.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'http://localhost:3000/api/users';
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'auth_user';

  private userSubject = new BehaviorSubject<UserData | null>(null);
  currentUser$ = this.userSubject.asObservable();

  isLoggedIn$ = this.currentUser$.pipe(map(user => !!user));

  constructor(private http: HttpClient) {
    const savedUser = this.getUser();
    if (savedUser) {
      this.userSubject.next(savedUser);
    }
  }

  login(username: string, password: string): Observable<LoginResponse> 
  {
    return this.http.post<LoginResponse>(`${this.API}/login`, { username, password }).pipe(
      tap(loginResponse => 
      {
        localStorage.setItem(this.TOKEN_KEY, loginResponse.token);
      }),
      switchMap(loginResponse => 
      {
        return this.http.get<UserData>(`${this.API}/me`, {
          headers: { Authorization: `Bearer ${loginResponse.token}` }
        }).pipe(
          tap(fullUserData => 
          {
            localStorage.setItem(this.USER_KEY, JSON.stringify(fullUserData));
            this.userSubject.next(fullUserData);
          }),
          map(() => loginResponse)
        );
      })
    );
  }

  register(data: {
    username: string;
    email: string;
    password: string;
    profile: {
      gender: string,
      bio: string,
      avatarUrl: string
    }
  }) {
    return this.http.post(`${this.API}/`, {
      username: data.username,
      email: data.email,
      password: data.password,
      profile: {
        gender: data.profile.gender,
        bio: data.profile.bio,
        avatarUrl: data.profile.avatarUrl
      }
    });
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.userSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): UserData | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
