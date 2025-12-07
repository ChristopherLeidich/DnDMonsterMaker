import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserData } from '../models/userdata.model';

@Injectable({ providedIn: 'root' })
export class UserdataService {
  private readonly API = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) { }

  me(): Observable<any> {
    return this.http.get(`${this.API}/me`);
  }

  getAllUsers() {
    return this.http.get<UserData[]>(`${this.API}/all`);
  }
}
