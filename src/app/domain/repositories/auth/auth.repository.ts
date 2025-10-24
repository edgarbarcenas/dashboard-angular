import { Observable } from 'rxjs';
import { Token } from '../../value-objects/auth/token.vo';
import { User } from '../../entities/user/user.entity';

export abstract class AuthRepository {
    abstract login(email: string, password: string): Observable<Token>;
    abstract getProfile(): Observable<User>;
    abstract logout(): void;
}