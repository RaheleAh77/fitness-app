import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Pipe({ standalone: false, name: 'translation', pure: false })
export class TranslationPipe implements PipeTransform {
  constructor(private readonly languageService: LanguageService) {}

  transform(value: string): string {
    if (value === 'canceled') {
      return this.languageService.translate('state.canceled');
    }
    if (value === 'completed') {
      return this.languageService.translate('state.completed');
    }
    return value;
  }
}
