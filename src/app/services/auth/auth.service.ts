import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserData, UserProfile, UserRole } from '../../models/userdata.model';

interface LoginResponse {
  token: string;
  user: { id: string; username: string; email: string; role: UserRole; profile: UserProfile; };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly API = 'http://localhost:3000/api/users';
  TOKEN_KEY = '';
  USER_KEY = 'auth_user';
  private loginUserSubject = new BehaviorSubject<UserData | null>(null);
  currentUser$ = this.loginUserSubject.asObservable();
  isLoggedIn$!: Observable<boolean>;

  constructor(private http: HttpClient) { }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API}/login`, { username, password }).pipe(
      tap((res) => {
        localStorage.setItem(this.TOKEN_KEY, res.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(res.user));
      })
    );
  }

  setLoggedInUser(user: UserData) {
    this.loginUserSubject.next(user);
  }

  getLoggedInUser(): UserData | null {
    return this.loginUserSubject.value;
  }

  checkLoggedInUser() {
    this.isLoggedIn$ = this.loginUserSubject.pipe(
      map(user => !!user)
    );
    return this.isLoggedIn$;
  }

  register(username: string, email: string, password: string, gender: string, bio: string, avatarUrl: string): Observable<any> {
    return this.http.post(`${this.API}/register`, { username, email, password, gender, bio, avatarUrl });
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.loginUserSubject.next(null);
    this.checkLoggedInUser();
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): { id: string; username: string; email: string; role: string } | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
