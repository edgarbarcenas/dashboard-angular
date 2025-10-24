import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { AuthRepository } from 'src/app/domain/repositories/auth/auth.repository';
import { Token } from 'src/app/domain/value-objects/auth/token.vo';
import { LoginDto } from '../../dto/login/login.dto';
import { AuthService } from 'src/app/infrastructure/adapters/auth/auth.service';

@Injectable({ providedIn: 'root' })
export class LoginUseCase {
    private authRepo = inject(AuthRepository);
    private authService = inject(AuthService);

    execute(data: LoginDto): Observable<Token> {
        return this.authRepo.login(data.email, data.password).pipe(
            tap(token => {
                localStorage.setItem('token', token.accessToken);
                localStorage.setItem('user', JSON.stringify(token.user));
                // Actualizar el estado del AuthService
                this.authService.user.set(token.user);
            })
        );
    }
}
