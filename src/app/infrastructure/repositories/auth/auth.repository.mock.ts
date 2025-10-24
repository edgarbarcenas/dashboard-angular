import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';

import { Business } from 'src/app/domain/entities/business/business.entity';
import { User } from 'src/app/domain/entities/user/user.entity';
import { AuthRepository } from 'src/app/domain/repositories/auth/auth.repository';
import { Token } from 'src/app/domain/value-objects/auth/token.vo';

/**
 * Implementación mock del repositorio de autenticación para desarrollo
 * Simula las llamadas al backend con datos ficticios
 */
@Injectable({ providedIn: 'root' })
export class AuthRepositoryMockImpl extends AuthRepository {

    login(email: string, password: string): Observable<Token> {
        // Validar credenciales de prueba
        const validCredentials = [
            { email: 'admin@example.com', password: 'admin123' },
            { email: 'user@example.com', password: 'user123' },
            { email: 'demo@demo.com', password: 'demo123' }
        ];

        const isValid = validCredentials.some(
            cred => cred.email === email && cred.password === password
        );

        if (!isValid) {
            return throwError(() => new Error('Credenciales inválidas'));
        }

        // Crear token mock
        const mockBusiness = new Business(
            1,
            'Empresa Demo',
            'empresa@demo.com',
            'Calle Falsa 123',
            'https://via.placeholder.com/150',
            true,
            '+56912345678',
            1, // planId como number
            1  // countryId como number
        );

        const permissions = email === 'admin@example.com' 
            ? ['CAN_VIEW_DASHBOARD', 'CAN_MANAGE_USERS', 'CAN_MANAGE_SETTINGS']
            : ['CAN_VIEW_DASHBOARD'];

        const mockUser = new User(
            '1', // id como string
            email === 'admin@example.com' ? 'Administrador' : 'Usuario Demo',
            email,
            email === 'admin@example.com' ? 'admin' : 'user',
            mockBusiness,
            permissions
        );

        const mockToken = new Token(
            'mock-jwt-token-' + Date.now(),
            mockUser
        );

        // Simular delay de red y retornar token
        return of(mockToken).pipe(delay(2000));
    }

    getProfile(): Observable<User> {
        const userData = localStorage.getItem('user');
        if (userData) {
            return of(JSON.parse(userData));
        }
        return throwError(() => new Error('Usuario no encontrado'));
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}