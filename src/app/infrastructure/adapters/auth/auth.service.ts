import { Injectable, signal } from '@angular/core';
import { User } from 'src/app/domain/entities/user/user.entity';


@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(this.getUserFromStorage());

  private getUserFromStorage(): User | null {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  }

  get token(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    const token = this.token;
    const user = this.user();
    
    // Para desarrollo, verificamos si existe token y usuario
    if (!token || !user) return false;
    
    // Si el token es mock (desarrollo), verificamos que sea válido
    if (token.startsWith('mock-jwt-token-')) {
      return true;
    }
    
    // Para tokens JWT reales (producción)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp > now;
    } catch {
      return false;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.user.set(null);
  }
}
