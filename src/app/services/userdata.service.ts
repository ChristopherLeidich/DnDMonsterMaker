import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserData, UserRole } from '../models/userdata.model';
import { AuthService } from './auth/auth.service';

@Injectable({ providedIn: 'root' })
export class UserdataService {
  private readonly API = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) { }

  // Fetch fresh profile data (useful on app load or refresh)
  getMe(): Observable<UserData> {
    return this.http.get<UserData>(`${this.API}/me`);
  }

  // Admin / social feature
  getAllUsers(): Observable<UserData[]> {
    return this.http.get<UserData[]>(`${this.API}/all`);
  }

  // Example: profile update
  updateProfile(profile: Partial<UserData>) {
    return this.http.put(`${this.API}/me`, profile);
  }

  updateUserRole(userId: string, role: UserRole) {
    return this.http.patch<UserData>(
      `${this.API}/${userId}/role`,
      { role }
    );
  }

  deleteUser(userId: string) {
    return this.http.delete(`${this.API}/${userId}`);
  }
}
