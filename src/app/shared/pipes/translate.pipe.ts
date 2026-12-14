import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { Subscription } from 'rxjs';
import { LanguageService } from '../services/language.service';

@Pipe({
  standalone: false,
  name: 'translate',
  pure: false,
})
export class TranslatePipe implements PipeTransform, OnDestroy {
  private readonly subscription: Subscription;

  constructor(
    private readonly languageService: LanguageService,
    changeDetectorRef: ChangeDetectorRef
  ) {
    this.subscription = this.languageService.language$.subscribe(() => {
      changeDetectorRef.markForCheck();
    });
  }

  transform(key: string, params?: Record<string, string | number>): string {
    return this.languageService.translate(key, params);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
