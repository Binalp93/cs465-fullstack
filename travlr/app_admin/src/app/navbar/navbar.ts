import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  public userName(): string {
    return this.authenticationService.getCurrentUser().name;
  }

  public onLogout(): void {
    this.authenticationService.logout();
    this.router.navigate(['']);
  }
}
