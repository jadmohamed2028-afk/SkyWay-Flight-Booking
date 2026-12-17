
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {

  username: string = '';
  password: string = '';

  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login(): void {

    this.errorMessage = '';
    this.loading = true;

    this.authService.login(this.username, this.password).subscribe({

      next: () => {
        this.loading = false;
        this.router.navigate(['/admin']);
      },

      error: () => {
        this.loading = false;
        this.errorMessage = 'Invalid username or password!';
      }

    });
  }
}
