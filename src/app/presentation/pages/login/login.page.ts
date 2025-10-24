import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoginUseCase } from 'src/app/application/use-cases/login/login.use-case';

@Component({
    standalone: true,
    selector: 'app-login',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.page.html'
})
export class LoginPage {
    private fb = inject(FormBuilder);
    private loginUseCase = inject(LoginUseCase);
    private router = inject(Router);

    form = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', Validators.required],
    });

    loading = signal(false);

    submit() {
        console.log('🔍 Login submit called');
        if (this.form.invalid) {
            console.log('❌ Form is invalid:', this.form.errors);
            return;
        }
        
        this.loading.set(true);
        console.log('🔄 Setting loading to true');

        const formValue = this.form.value;
        const loginData = {
            email: formValue.email!,
            password: formValue.password!
        };
        
        console.log('📤 Sending login data:', loginData);
        
        this.loginUseCase.execute(loginData).subscribe({
            next: (token) => {
                console.log('✅ Login successful, token received:', token);
                this.loading.set(false);

                const user = token.user;
                console.log('👤 User data:', user);
                console.log('🔑 User permissions:', user.rolePermissions);
                
                if (user.rolePermissions.includes('CAN_VIEW_DASHBOARD')) {
                    console.log('🎯 User can view dashboard, navigating...');
                    this.router.navigate(['/dashboard']).then(success => {
                        console.log('🚀 Navigation result:', success);
                    });
                } else {
                    console.log('🚫 User unauthorized, redirecting...');
                    this.router.navigateByUrl('/unauthorized');
                }
            },
            error: (error) => {
                console.error('❌ Login error:', error);
                this.loading.set(false);
            },
        });
    }
}


export default LoginPage;
