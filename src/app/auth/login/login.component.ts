import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { UIService } from 'src/app/shared/services/ui.service';
import { Subscription } from 'rxjs';
import { AppLanguage, LanguageService } from 'src/app/shared/services/language.service';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit, OnDestroy {
  isLoading: boolean = false;
  private readonly loadingStateSubs = new Subscription();
  language: AppLanguage = 'fa';
  email = '';
  password = '';
  emailTouched = false;
  passwordTouched = false;
  constructor(
    private readonly authService: AuthService,
    private readonly uiService: UIService,
    private readonly languageService: LanguageService,
    private readonly changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadingStateSubs.add(
      this.uiService.loadingState.subscribe(
        (isLoading) => {
          this.isLoading = isLoading;
          this.changeDetectorRef.markForCheck();
        }
      )
    );
    this.loadingStateSubs.add(
      this.languageService.language$.subscribe((language) => {
        this.language = language;
        this.changeDetectorRef.markForCheck();
      })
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
    const at = this.email.indexOf('@');
    return this.emailTouched && this.email !== '' && !(at > 0 && this.email.includes('.', at + 1));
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
