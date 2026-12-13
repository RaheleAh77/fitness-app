import { Component, OnInit } from '@angular/core';
import { ThemeService } from './shared/services/theme.service';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'fitness';

  constructor(private readonly themeService: ThemeService) {}

  ngOnInit(): void {
    this.themeService.initialize();
  }
}
