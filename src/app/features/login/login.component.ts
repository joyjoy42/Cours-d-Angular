import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SecurityService } from '../../core/services/security.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private securityService = inject(SecurityService);
  private router = inject(Router);

  onLogin() {
    // Mock user and token
    const user = { username: 'testuser', role: 'ADMIN' };
    const token = 'fake-jwt-token';

    this.securityService.login(user, token);
    this.router.navigate(['/dash']);
  }
}
