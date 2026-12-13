import {
  Component,
  EventEmitter,
  Output, OnInit, OnDestroy
} from '@angular/core';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/services/auth.service';

@Component({
  standalone: false,
  selector: 'app-sidenav-list',
  templateUrl: './sidenav-list.component.html',
  styleUrls: ['./sidenav-list.component.css'],
})
export class SidenavListComponent implements OnInit, OnDestroy {
  @Output() closeSidenav = new EventEmitter<void>();
  isAuth!: boolean;
  subscription!: Subscription;

  constructor(private readonly authService: AuthService) {}

  ngOnInit() {
    this.subscription = this.authService.authChange.subscribe((authStatus) => {
      this.isAuth = authStatus;
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
  onClose() {
    this.closeSidenav.emit();
  }

  logoutAccount() {
    this.onClose();
    this.authService.logout();
  }
}
