import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { LanguageService } from 'src/app/shared/services/language.service';
import { Exercise } from '../models/exercise.model';
import { TrainingService } from '../services/training.service';
import { PastTrainingComponent } from './past-training.component';

describe('PastTrainingComponent', () => {
  let component: PastTrainingComponent;
  let fixture: ComponentFixture<PastTrainingComponent>;

  beforeEach(async () => {
    const trainingService = jasmine.createSpyObj<TrainingService>(
      'TrainingService',
      ['fetchCompleteOrCancelExercises'],
      {
        finishedExChanged: new Subject<Exercise[]>(),
        finishedExercisesError: new Subject<unknown>(),
      }
    );
    const snackBar = jasmine.createSpyObj<MatSnackBar>('MatSnackBar', ['open']);
    const languageService = jasmine.createSpyObj<LanguageService>(
      'LanguageService',
      ['translate']
    );

    await TestBed.configureTestingModule({
      declarations: [PastTrainingComponent],
      providers: [
        { provide: TrainingService, useValue: trainingService },
        { provide: MatSnackBar, useValue: snackBar },
        { provide: LanguageService, useValue: languageService },
      ],
    })
      .overrideComponent(PastTrainingComponent, { set: { template: '' } })
      .compileComponents();

    fixture = TestBed.createComponent(PastTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
