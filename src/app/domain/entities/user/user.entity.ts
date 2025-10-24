import { Business } from '../business/business.entity';

export class User {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public role: string,
        public business: Business,
        public rolePermissions: string[],
    ) { }
}