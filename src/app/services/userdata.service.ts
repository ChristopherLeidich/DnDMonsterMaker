import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserdataService {
  private readonly API = 'http://localhost:3000/api/users';

  constructor(private http: HttpClient) {}

  me(): Observable<any> {
    return this.http.get(`${this.API}/me`);
  }
}
