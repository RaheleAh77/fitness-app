import { AuthData } from '../models/auth.model';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UIService } from '../../shared/services/ui.service';
import firebase from 'firebase/compat/app';

@Injectable()
export class AuthService {
  authChange = new BehaviorSubject<boolean>(false);
  readonly authState$: Observable<firebase.User | null>;
  private isAuthenticated = false;

  constructor(
    private readonly router: Router,
    private readonly fireAuth: AngularFireAuth,
    private readonly snackbar: MatSnackBar,
    private readonly uiService:UIService
  ) {
    this.authState$ = this.fireAuth.authState;
    this.authState$.subscribe((user) => {
      this.isAuthenticated = !!user;
      this.authChange.next(this.isAuthenticated);
    });
  }

  registerUser(authData: AuthData) {
    this.uiService.loadingState.next(true);
    this.fireAuth
      .createUserWithEmailAndPassword(authData.email, authData.password)
      .then((result) => {
        this.uiService.loadingState.next(false);
        this.successfulAuth();
      })
      .catch((error) => {
        this.uiService.loadingState.next(false);
        this.snackbar.open(this.getPersianErrorMessage(error, 'register'), '', {
          duration: 3000,
        });
        this.failfullAuth();
      });
  }

  login(authData: AuthData) {
    this.uiService.loadingState.next(true);
    this.fireAuth
      .signInWithEmailAndPassword(authData.email, authData.password)
      .then((result) => {
        this.uiService.loadingState.next(false);
        this.successfulAuth();
      })
      .catch((error) => {
        this.uiService.loadingState.next(false);
        this.snackbar.open(this.getPersianErrorMessage(error, 'login'), '', {
          duration: 3000,
        });
      });
  }

  logout() {
    this.fireAuth
      .signOut()
      .then(() => this.router.navigate(['/login']))
      .catch((error: { message?: string }) => {
        this.snackbar.open(
          error.message ?? 'خروج ناموفق بود؛ دوباره تلاش کن.',
          '',
          { duration: 3000 }
        );
      });
  }

  isAuth() {
    return this.isAuthenticated;
  }

  private successfulAuth() {
    void this.router.navigate(['/training']);
  }

  private failfullAuth() {
    void this.router.navigate(['/signup']);
  }

  private getPersianErrorMessage(
    error: { code?: string; message?: string },
    action: 'login' | 'register'
  ): string {
    const messages: Record<string, string> = {
      'auth/email-already-in-use': 'این ایمیل قبلاً ثبت‌نام کرده است؛ می‌توانی وارد شوی.',
      'auth/email-already-exists': 'این ایمیل قبلاً ثبت‌نام کرده است؛ می‌توانی وارد شوی.',
      'auth/invalid-email': 'قالب ایمیل وارد شده معتبر نیست.',
      'auth/user-not-found': 'کاربری با این ایمیل ثبت‌نام نکرده است.',
      'auth/wrong-password': 'رمز عبور اشتباه است.',
      'auth/invalid-password': 'رمز عبور اشتباه است.',
      'auth/invalid-credential': 'ایمیل یا رمز عبور اشتباه است.',
      'auth/invalid-login-credentials': 'ایمیل یا رمز عبور اشتباه است.',
      'auth/weak-password': 'رمز عبور ضعیف است؛ حداقل شش کاراکتر وارد کن.',
      'auth/missing-password': 'رمز عبور را وارد کن.',
      'auth/missing-email': 'ایمیل را وارد کن.',
      'auth/too-many-requests': 'تلاش‌های بیش از حد؛ کمی بعد دوباره امتحان کن.',
      'auth/network-request-failed': 'خطای شبکه؛ اتصال اینترنت خود را بررسی کن.',
      'auth/user-disabled': 'این حساب کاربری غیرفعال شده است.',
      'auth/operation-not-allowed': 'ورود با ایمیل و رمز عبور در حال حاضر فعال نیست.',
      'auth/admin-restricted-operation': 'این عملیات در حال حاضر مجاز نیست.',
      'auth/account-exists-with-different-credential': 'حسابی با این اطلاعات و روش ورود دیگری وجود دارد.',
      'auth/credential-already-in-use': 'این اطلاعات ورود قبلاً به حساب دیگری متصل شده است.',
      'auth/requires-recent-login': 'برای این کار باید دوباره وارد حساب کاربری شوی.',
      'auth/internal-error': 'خطای داخلی رخ داد؛ دوباره تلاش کن.',
      'auth/quota-exceeded': 'سهمیه سرویس تمام شده است؛ کمی بعد دوباره تلاش کن.',
      'auth/timeout': 'زمان درخواست تمام شد؛ دوباره تلاش کن.',
    };
    const rawCode = error?.code ?? '';
    const code = rawCode.startsWith('auth/') ? rawCode : `auth/${rawCode}`;
    if (rawCode && messages[code]) {
      return messages[code];
    }
    return action === 'login'
      ? 'ورود ناموفق بود؛ ایمیل و رمز عبور را بررسی کن.'
      : 'ثبت‌نام ناموفق بود؛ دوباره تلاش کن.';
  }
}
