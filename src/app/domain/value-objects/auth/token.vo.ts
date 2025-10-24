import { User } from '../../entities/user/user.entity';

export class Token {
    constructor(
        public accessToken: string,
        public user: User
    ) { }

    isExpired(): boolean {
        try {
            const payload = JSON.parse(atob(this.accessToken.split('.')[1]));
            const now = Math.floor(Date.now() / 1000);
            return payload.exp < now;
        } catch {
            return true;
        }
    }
}
