import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import {
  LoginRequest,
  LoginResponse
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5152/api';

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/auth/login`,
      request
    ).pipe(
      tap(response => {
        sessionStorage.setItem(
          'access_token',
          response.accessToken
        );

        sessionStorage.setItem(
          'username',
          response.username
        );

        sessionStorage.setItem(
          'role',
          response.role
        );

        sessionStorage.setItem(
          'expires_at',
          response.expiresAtUtc
        );
      })
    );
  }

  logout(): void {
    sessionStorage.clear();
  }

  getToken(): string | null {
    const token = sessionStorage.getItem('access_token');

    const expiry = sessionStorage.getItem('expires_at');

    if (!token || !expiry ||
        new Date(expiry).getTime() <= Date.now()) {
      this.logout();
      return null;
    }

    return token;
  }

  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }
}