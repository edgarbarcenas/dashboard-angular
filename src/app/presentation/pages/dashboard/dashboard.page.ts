import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../components';
import { User } from 'src/app/domain/entities/user/user.entity';

/**
 * Página principal del dashboard siguiendo la arquitectura hexagonal
 */
@Component({
    selector: 'app-dashboard',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [CommonModule, ButtonComponent],
    templateUrl: './dashboard.page.html',
    styleUrls: ['./dashboard.page.css']
})
export class DashboardPage implements OnInit {
    user = signal<User | null>(null);
    router = inject(Router);

    ngOnInit() {
        console.log('🚀 Dashboard component initialized');
        this.loadUserData();
    }

    /**
     * Carga los datos del usuario desde localStorage
     */
    private loadUserData() {
        console.log('👤 Loading user data from localStorage');
        const userData = localStorage.getItem('user');
        if (userData) {
            const user = JSON.parse(userData);
            console.log('✅ User data loaded:', user);
            this.user.set(user);
        } else {
            console.log('❌ No user data found in localStorage');
        }
    }

    /**
     * Maneja el logout del usuario
     */
    onLogout() {
        if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            this.router.navigate(['/']);
        }
    }
}

export default DashboardPage;