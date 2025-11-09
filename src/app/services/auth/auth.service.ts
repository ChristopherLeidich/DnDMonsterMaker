import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedIn = false;

  constructor(private http: HttpClient) { }
  

  login(name: string, password: string) {
    // Gib das Observable zurück, NICHT hier abonnieren!
    return this.http.post<{ token: string }>('http://localhost:3000/login', { name, password });
  }

  getCurrentUser() {
    const token = localStorage.getItem('token');
    return this.http.get<{ name: string, email: string }>('http://localhost:3000/users/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  handleLoginResponse(response: { token: string }) {
    if (response && response.token) {
      localStorage.setItem('token', response.token);
      const decoded: any = jwtDecode(response.token);
      localStorage.setItem('isAdmin', decoded.is_Admin ? 'true' : 'false');
      localStorage.setItem('name', decoded.name);
      this.isLoggedIn = true;
    }
  }

  logout() {
    this.isLoggedIn = false;
    localStorage.removeItem('token');
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('name');
    localStorage.clear;
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || !!localStorage.getItem('token');
  }

  isAdmin(): boolean {
    return localStorage.getItem('isAdmin') === 'true';
  }

}
