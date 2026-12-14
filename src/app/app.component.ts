import { Component, OnInit } from '@angular/core';
import { ThemeService } from './shared/services/theme.service';
import { LanguageService } from './shared/services/language.service';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'fitness';

  constructor(
    private readonly themeService: ThemeService,
    private readonly languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.themeService.initialize();
    this.languageService.initialize();
  }
}
