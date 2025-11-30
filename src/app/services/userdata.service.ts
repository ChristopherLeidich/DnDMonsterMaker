import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserData } from '../models/userdata.model';

@Injectable({
    providedIn: 'root'
})
export class UserDataService {
    private userDataSignal = signal<UserData[]>([]);

    constructor(private http: HttpClient) { }



    getUserData() {
        this.http.get<UserData[]>('http://localhost:3000/api/users/all')
            .subscribe(response => {
                this.userDataSignal.set(response);
            });
    }
    addUserData(userData: UserData) {
        this.http.post('http://localhost:3000/api/users', userData)
            .subscribe(() => this.getUserData());
    }
    get userData() {
        return this.userDataSignal;
    }

    updateUserData(id: number, userData: Partial<UserData>) {
        this.http.put(`http://localhost:3000/api/users/${id}`, userData)
            .subscribe(() => this.getUserData());
    }

    deleteUser(id: number) {
        this.http.delete(`http://localhost:3000/api/users/${id}`)
            .subscribe(() => this.getUserData());
    }

    registerUser(username: string, email: string, password: string, gender: string, bio: string, avatarUrl: string) {
        return this.http.post('http://localhost:3000/api/users/', {
            username,
            email,
            password,
            profile: { gender, bio, avatarUrl }
        });
    }

    loginUser(username: string, password: string) {
        return this.http.post<{ token: string }>('http://localhost:3000/api/users/login', { username, password });
    }
}
