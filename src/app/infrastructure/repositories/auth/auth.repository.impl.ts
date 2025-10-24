import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Business } from 'src/app/domain/entities/business/business.entity';
import { User } from 'src/app/domain/entities/user/user.entity';
import { AuthRepository } from 'src/app/domain/repositories/auth/auth.repository';
import { Token } from 'src/app/domain/value-objects/auth/token.vo';
import { HttpClientService } from '../../http/http-client.service';


@Injectable({ providedIn: 'root' })
export class AuthRepositoryImpl extends AuthRepository {
    private http = inject(HttpClientService);

    login(email: string, password: string): Observable<Token> {
        return this.http
            .post<any>('/auth/login', { email, password })
            .pipe(
                map((res) => {
                    const business = new Business(
                        res.user.business.id,
                        res.user.business.name,
                        res.user.business.email,
                        res.user.business.address,
                        res.user.business.logo,
                        res.user.business.active,
                        res.user.business.phone,
                        res.user.business.planId,
                        res.user.business.countryId,
                    );

                    const user = new User(
                        res.user.id,
                        res.user.name,
                        res.user.email,
                        res.user.role,
                        business,
                        res.user.rolePermissions,
                    );

                    const token = new Token(res.accessToken, user);
                    return token;
                })
            );
    }

    getProfile(): Observable<User> {
        return this.http.get<User>('/auth/profile');
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}
