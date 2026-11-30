import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private fb = inject(FormBuilder);

  private authService = inject(AuthService);

  private router = inject(Router);

  errorMessage = '';

  loading = false;

  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  login(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.errorMessage = '';

    this.authService.login(
      this.loginForm.getRawValue()
    ).subscribe({

      next: (response) => {

        this.loading = false;

        if (response.role === 'Admin') {
          this.router.navigate(['/dashboard']);
        }
        else if (response.role === 'Provider') {
          this.router.navigate(['/claims']);
        }
        else {
          this.router.navigate(['/review']);
        }
      },

      error: () => {

        this.loading = false;

        this.errorMessage =
          'Invalid username or password.';
      }
    });
  }
}