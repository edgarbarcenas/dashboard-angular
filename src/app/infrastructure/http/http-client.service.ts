import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HttpClientService {
    private http = inject(HttpClient);
    private baseUrl = 'https://api.tudominio.cl';

    get headers(): HttpHeaders {
        const token = localStorage.getItem('token');
        return new HttpHeaders({ Authorization: `Bearer ${token}` });
    }

    post<T>(endpoint: string, body: any) {
        return this.http.post<T>(`${this.baseUrl}${endpoint}`, body, { headers: this.headers });
    }

    get<T>(endpoint: string) {
        return this.http.get<T>(`${this.baseUrl}${endpoint}`, { headers: this.headers });
    }
}