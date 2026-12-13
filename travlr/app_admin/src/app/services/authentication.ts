import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private storage = inject(BROWSER_STORAGE);
  private tripDataService = inject(TripDataService);

  private tokenKey = 'travlr-token';

  // Signal copy of the token so every component re-renders on login/logout
  private token = signal<string>(this.storage.getItem(this.tokenKey) ?? '');

  // Get our token from Storage provider
  public getToken(): string {
    return this.token();
  }

  // Save our token to Storage provider
  public saveToken(token: string): void {
    this.storage.setItem(this.tokenKey, token);
    this.token.set(token);
  }

  // Logout of our application and remove the JWT from Storage
  public logout(): void {
    this.storage.removeItem(this.tokenKey);
    this.token.set('');
  }

  // Boolean to determine if we are logged in and the token is still valid
  public isLoggedIn(): boolean {
    const payload = this.decodePayload();
    if (!payload) {
      return false;
    }
    return payload.exp > Date.now() / 1000;
  }

  // Retrieve the current user (only if logged in)
  public getCurrentUser(): User {
    const user = new User();
    const payload = this.decodePayload();
    if (payload && this.isLoggedIn()) {
      user.email = payload.email;
      user.name = payload.name;
    }
    return user;
  }

  // Login method that leverages the login method in tripDataService
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService
      .login(user, passwd)
      .pipe(tap((value: AuthResponse) => value?.token && this.saveToken(value.token)));
  }

  // Register method that leverages the register method in tripDataService
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService
      .register(user, passwd)
      .pipe(tap((value: AuthResponse) => value?.token && this.saveToken(value.token)));
  }

  // Decode the middle (payload) section of the JWT
  private decodePayload(): any {
    const token = this.getToken();
    if (!token) {
      return null;
    }
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }
}
