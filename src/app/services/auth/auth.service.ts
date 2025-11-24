import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { userController } from '../../../../backend/src/controller/User.controller';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedIn = false;

  constructor(private http: HttpClient) { }


  login(username: string, password: string) {
    // Gib das Observable zurück, NICHT hier abonnieren!
    return this.http.post<{ token: string }>('http://localhost:3000/api/users/login', { username, password });
  }

  getCurrentUser() {
    const token = localStorage.getItem('token');
    return this.http.get<{ username: string, email: string, role: string }>('http://localhost:3000/api/users/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
  }

  handleLoginResponse(response: { token: string }) {
    if (response && response.token) {
      localStorage.setItem('token', response.token);
      const decoded: any = jwtDecode(response.token);
      localStorage.setItem('role', decoded.role);
      localStorage.setItem('username', decoded.username);
      this.isLoggedIn = true;
    }
  }

  logout() {
    this.isLoggedIn = false;
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.clear;
  }

  isAuthenticated(): boolean {
    return this.isLoggedIn || !!localStorage.getItem('token');
  }

}
