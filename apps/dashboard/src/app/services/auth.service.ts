import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginDto, User } from '@achallenge/data';

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    private readonly apiUrl = 'http://localhost:3000/api';
    private readonly tokenKey = 'auth_token';

    currentUser = signal<User | null>(this.getStoredUser());
    isAuthenticated = signal<boolean>(!!this.getToken());

    constructor(private http: HttpClient, private router: Router) { }

    login(loginDto: LoginDto) {
        return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, loginDto).pipe(
            tap((res) => {
                localStorage.setItem(this.tokenKey, res.accessToken);
                localStorage.setItem('user', JSON.stringify(res.user));
                this.currentUser.set(res.user);
                this.isAuthenticated.set(true);
            })
        );
    }

    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem('user');
        this.currentUser.set(null);
        this.isAuthenticated.set(false);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    private getStoredUser(): User | null {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
}
