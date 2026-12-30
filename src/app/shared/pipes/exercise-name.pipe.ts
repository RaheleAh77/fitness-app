import { Pipe, PipeTransform } from '@angular/core';
import { Exercise } from '../../training/models/exercise.model';
import { LanguageService } from '../services/language.service';

@Pipe({
  standalone: false,
  name: 'exerciseName',
  pure: false,
})
export class ExerciseNamePipe implements PipeTransform {
  constructor(private readonly languageService: LanguageService) {}

  transform(
    exercise: Pick<Partial<Exercise>, 'name' | 'nameEn'> | null | undefined
  ): string {
    if (!exercise) {
      return '';
    }

    const englishName = exercise.nameEn?.trim();
    return this.languageService.language === 'en' && englishName
      ? englishName
      : (exercise.name ?? '');
  }
}
