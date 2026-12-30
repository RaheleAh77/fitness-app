import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { ProgressSpinnerMode } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { take } from 'rxjs';
import { TrainingService } from '../services/training.service';
import { StopTrainingModalComponent } from './stop-training-modal/stop-training-modal.component';
import { LanguageService } from 'src/app/shared/services/language.service';

@Component({
  standalone: false,
  selector: 'app-current-training',
  templateUrl: './current-training.component.html',
  styleUrls: ['./current-training.component.css'],
})
export class CurrentTrainingComponent implements OnInit, OnDestroy {
  color: ThemePalette = 'primary';
  mode: ProgressSpinnerMode = 'determinate';
  value = signal(0);
  timer: ReturnType<typeof setInterval> | null = null;

  constructor(
    public dialog: MatDialog,
    private readonly trainingService: TrainingService,
    private readonly snackBar: MatSnackBar,
    private readonly languageService: LanguageService
  ) {}

  get runningExercise() {
    return this.trainingService.getRunnigExercise();
  }

  ngOnInit(): void {
    this.startOrResumeTraining();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  startOrResumeTraining(): void {
    this.clearTimer();
    const durationSeconds = Number(this.runningExercise?.duration);
    if (!Number.isFinite(durationSeconds) || durationSeconds <= 0) {
      return;
    }
    const durationMs = durationSeconds * 1000;
    const tickMs = 100;
    let elapsedMs = (durationMs * this.value()) / 100;
    this.timer = setInterval(() => {
      elapsedMs = Math.min(durationMs, elapsedMs + tickMs);
      const progress = Math.floor((elapsedMs / durationMs) * 100);
      this.value.set(progress);
      if (progress === 100) {
        this.clearTimer();
        void this.trainingService
          .completeExecise()
          .catch((error: unknown) => this.showSaveFailure(error));
      }
    }, tickMs);
  }

  onStop(): void {
    this.clearTimer();
    const dialogRef = this.dialog.open(StopTrainingModalComponent, {
      data: { value: this.value() },
    });

    dialogRef.afterClosed().pipe(take(1)).subscribe((result) => {
      if (result) {
        void this.trainingService
          .cancelExercise(this.value())
          .catch((error: unknown) => {
            this.showSaveFailure(error);
            this.startOrResumeTraining();
          });
      } else {
        this.startOrResumeTraining();
      }
    });
  }

  private clearTimer(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private showSaveFailure(error: unknown): void {
    console.error('Failed to save workout:', error);
    this.snackBar.open(
      this.languageService.translate('training.saveFailed'),
      '',
      { duration: 5000 }
    );
  }
}
