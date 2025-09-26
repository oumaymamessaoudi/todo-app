import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userEmail$ = new BehaviorSubject<string | null>(localStorage.getItem('userEmail'));
  currentUser$ = this.userEmail$.asObservable();

  login(email: string) {
    localStorage.setItem('userEmail', email);
    this.userEmail$.next(email);
  }

  logout() {
    localStorage.removeItem('userEmail');
    this.userEmail$.next(null);
  }

  getCurrentEmail(): string | null {
    return this.userEmail$.getValue();
  }
}
