import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Subject } from 'rxjs';
import { TrainingService } from '../services/training.service';
import { StopTrainingModalComponent } from './stop-training-modal/stop-training-modal.component';
import { CurrentTrainingComponent } from './current-training.component';

describe('CurrentTrainingComponent', () => {
  let component: CurrentTrainingComponent;
  let fixture: ComponentFixture<CurrentTrainingComponent>;
  let trainingService: jasmine.SpyObj<TrainingService>;
  let dialog: jasmine.SpyObj<MatDialog>;
  let dialogClosed: Subject<boolean | undefined>;

  beforeEach(async () => {
    trainingService = jasmine.createSpyObj<TrainingService>(
      'TrainingService',
      ['getRunnigExercise', 'completeExecise', 'cancelExercise']
    );
    trainingService.getRunnigExercise.and.returnValue({
      id: 'exercise-1',
      name: 'Exercise',
      duration: 2,
      calories: 10,
    });
    dialog = jasmine.createSpyObj<MatDialog>('MatDialog', ['open']);
    dialogClosed = new Subject<boolean | undefined>();
    dialog.open.and.returnValue({
      afterClosed: () => dialogClosed.asObservable(),
    } as MatDialogRef<StopTrainingModalComponent, boolean>);

    await TestBed.configureTestingModule({
      declarations: [CurrentTrainingComponent],
      providers: [
        { provide: TrainingService, useValue: trainingService },
        { provide: MatDialog, useValue: dialog },
      ],
    })
      .overrideComponent(CurrentTrainingComponent, {
        set: { template: '<span>{{ value() }}</span>' },
      })
      .compileComponents();

    fixture = TestBed.createComponent(CurrentTrainingComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('updates progress and completes the exercise at its duration', fakeAsync(() => {
    fixture.detectChanges();

    expect(component.timer).not.toBeNull();
    tick(1000);
    expect(component.value()).toBe(50);

    tick(1000);
    expect(component.value()).toBe(100);
    expect(trainingService.completeExecise).toHaveBeenCalledTimes(1);
  }));

  it('cancels the exercise after confirming the stop dialog', () => {
    fixture.detectChanges();
    component.value.set(25);

    component.onStop();
    dialogClosed.next(true);

    expect(trainingService.cancelExercise).toHaveBeenCalledOnceWith(25);
  });
});
