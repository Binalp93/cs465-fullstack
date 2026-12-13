import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private router = inject(Router);
  private authenticationService = inject(AuthenticationService);

  formError = signal('');
  submitted = signal(false);

  credentials = {
    name: '',
    email: '',
    password: ''
  };

  public onLoginSubmit(): void {
    this.formError.set('');
    if (!this.credentials.email || !this.credentials.password || !this.credentials.name) {
      this.formError.set('All fields are required, please try again');
      return;
    }
    this.doLogin();
  }

  private doLogin(): void {
    const newUser = {
      name: this.credentials.name,
      email: this.credentials.email
    } as User;

    this.submitted.set(true);
    this.authenticationService.login(newUser, this.credentials.password).subscribe({
      next: () => {
        if (this.authenticationService.isLoggedIn()) {
          this.router.navigate(['']);
        }
      },
      error: (err) => {
        this.submitted.set(false);
        this.formError.set(
          err.status === 401 ? 'Invalid email or password' : 'Login failed. Is the Express server running?'
        );
        console.log('Error: ' + err.message);
      }
    });
  }
}
