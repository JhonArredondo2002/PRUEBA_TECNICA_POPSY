import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormGroup, FormControl } from '@angular/forms';
import { LoginServices } from '../services/login';

@Component({
  selector: 'app-login',
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly loginService = inject(LoginServices);
  readonly loginform = this.fb.group({
    email: ['', [Validators.email, Validators.required]],
    password: [
      '',
      [Validators.minLength(6), Validators.required, Validators.pattern('^(?=.*[A-Z]).*$')],
    ],
  });
  onSubmit(): void {
    console.log(this.loginform.valid);
    if (this.loginform.valid) {
      const email = this.loginform.value.email!;
      const password = this.loginform.value.password!;

      this.loginService
        .login(email, password)
        .subscribe({
          next: (response) => console.log(response),
          error: (error) => console.log(error),
        });

      alert(`Email:${this.loginform.value.email} , Password:${this.loginform.value.password}`);
    }
  }
}
