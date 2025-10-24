export class Business {
    constructor(
        public id: number,
        public name: string,
        public email: string,
        public address: string,
        public logo: string | null,
        public active: boolean,
        public phone: string,
        public planId: number,
        public countryId: number,
    ) { }
}