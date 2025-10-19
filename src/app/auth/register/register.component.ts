import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  showPassword = false;
  passwordStrength = 0;
  message = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: [''],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.registerForm.get('password')?.valueChanges.subscribe(val => {
      this.passwordStrength = this.calculateStrength(val);
    });
  }

  calculateStrength(password: string): number {
    let strength = 0;
    if (!password) return strength;
    if (password.length >= 6) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[\W]/.test(password)) strength++;
    return strength;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (this.registerForm.invalid) return;
    this.authService.register(this.registerForm.value).subscribe({
      next: () => {
        this.message = 'Registration successful!';
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.message = err.error.message || 'Registration failed';
      }
    });
  }
}
