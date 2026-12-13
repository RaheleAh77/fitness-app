import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { AuthService } from 'src/app/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { ThemeService } from 'src/app/shared/services/theme.service';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() sidenavToggle = new EventEmitter<void>();
  isAuth = false;
  isDarkMode = false;
  private readonly subscription = new Subscription();

  constructor(
    private readonly authService: AuthService,
    private readonly themeService: ThemeService
  ) {}

  ngOnInit() {
    this.subscription.add(
      this.authService.authChange.subscribe((authStatus) => {
        this.isAuth = authStatus;
      })
    );
    this.subscription.add(
      this.themeService.theme$.subscribe((theme) => {
        this.isDarkMode = theme === 'dark';
      })
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  onToggleSidenav() {
    this.sidenavToggle.emit();
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  logoutAccount() {
    this.authService.logout();
  }
}
