import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserData } from '../models/userdata.model';
import { AuthService } from './auth/auth.service';

@Injectable({ providedIn: 'root' })
export class UserdataService {
  private readonly API = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient, private authService: AuthService) { }

  getMe(): Observable<UserData> {
    return this.http.get<UserData>(`${this.API}/me`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem(this.authService.TOKEN_KEY)}`,
      }
    });
  }

  getAllUsers() {
    return this.http.get<UserData[]>(`${this.API}/all`);
  }
}
