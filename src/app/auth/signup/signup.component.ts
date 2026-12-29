import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UIService } from 'src/app/shared/services/ui.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: false,
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupComponent implements OnInit, OnDestroy {
  isLoading = false;
  loadingStateSubs!: Subscription;
  email = '';
  password = '';
  birthDate = '';
  termsChecked = false;
  emailTouched = false;
  passwordTouched = false;
  constructor(private readonly authService: AuthService, private readonly uiService: UIService) {}

  ngOnInit() {
    this.loadingStateSubs = this.uiService.loadingState.subscribe(
      (isLoading) => {
        this.isLoading = isLoading;
      }
    );
  }

  onSubmit() {
    this.authService.registerUser({
      email: this.email,
      password: this.password,
    });
  }

  ngOnDestroy() {
    this.loadingStateSubs.unsubscribe();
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
}
