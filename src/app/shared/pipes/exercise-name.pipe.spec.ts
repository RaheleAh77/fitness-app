import { TestBed } from '@angular/core/testing';
import { LanguageService } from '../services/language.service';
import { ExerciseNamePipe } from './exercise-name.pipe';

describe('ExerciseNamePipe', () => {
  let languageService: LanguageService;
  let pipe: ExerciseNamePipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LanguageService],
    });
    languageService = TestBed.inject(LanguageService);
    pipe = new ExerciseNamePipe(languageService);
  });

  it('uses the English name when English is selected', () => {
    languageService.setLanguage('en', false);

    expect(
      pipe.transform({ name: 'اسکوات', nameEn: 'Squat' })
    ).toBe('Squat');
  });

  it('uses the Persian name when Persian is selected', () => {
    languageService.setLanguage('fa', false);

    expect(
      pipe.transform({ name: 'اسکوات', nameEn: 'Squat' })
    ).toBe('اسکوات');
  });

  it('falls back to the original name if the English name is missing', () => {
    languageService.setLanguage('en', false);

    expect(pipe.transform({ name: 'نام ورزشی نامشخص' })).toBe(
      'نام ورزشی نامشخص'
    );
  });

  it('uses the English name stored with the exercise', () => {
    languageService.setLanguage('en', false);

    expect(pipe.transform({ name: 'شنا', nameEn: 'Push-up' })).toBe('Push-up');
  });

  it('translates exercises added to the database without static mappings', () => {
    languageService.setLanguage('en', false);

    expect(pipe.transform({ name: 'برپه', nameEn: 'Burpee' })).toBe('Burpee');
  });

  it('falls back to the database name when no English name is stored', () => {
    languageService.setLanguage('en', false);

    expect(pipe.transform({ name: 'برپه' })).toBe('برپه');
  });
});
