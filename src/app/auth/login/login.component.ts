import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UIService } from 'src/app/shared/services/ui.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit, OnDestroy {
  isLoading: boolean = false;
  loadingStateSubs!: Subscription;
  email = '';
  password = '';
  emailTouched = false;
  passwordTouched = false;
  constructor(private readonly authService: AuthService, private readonly uiService: UIService) {}

  ngOnInit(): void {
    this.loadingStateSubs = this.uiService.loadingState.subscribe(
      (isLoading) => {
        this.isLoading = isLoading;
      }
    );
  }

  onSubmit() {
    this.authService.login({
      email: this.email,
      password: this.password,
    });
  }

  markEmailTouched() {
    this.emailTouched = true;
  }

  markPasswordTouched() {
    this.passwordTouched = true;
  }

  get emailInvalid(): boolean {
    return this.emailTouched && this.email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email);
  }

  get emailRequired(): boolean {
    return this.emailTouched && this.email === '';
  }

  get passwordInvalid(): boolean {
    return this.passwordTouched && this.password.length < 6;
  }

  ngOnDestroy() {
    this.loadingStateSubs.unsubscribe();
  }
}
