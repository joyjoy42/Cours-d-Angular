import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class SecurityService {
    private readonly USER_KEY = 'auth-user';
    private readonly TOKEN_KEY = 'auth-token';

    constructor() { }

    public login(user: any, token: string): void {
        window.localStorage.removeItem(this.USER_KEY);
        window.localStorage.removeItem(this.TOKEN_KEY);

        window.localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        window.localStorage.setItem(this.TOKEN_KEY, token);
    }

    public logout(): void {
        window.localStorage.clear();
    }

    public getToken(): string | null {
        return window.localStorage.getItem(this.TOKEN_KEY);
    }

    public getUser(): any {
        const user = window.localStorage.getItem(this.USER_KEY);
        return user ? JSON.parse(user) : null;
    }

    public isAuthenticated(): boolean {
        return !!this.getToken();
    }
}
