import {
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Exercise } from '../models/exercise.model';
import { TrainingService } from '../services/training.service';
import { LanguageService } from 'src/app/shared/services/language.service';

@Component({
  standalone: false,
  selector: 'app-new-training',
  templateUrl: './new-training.component.html',
  styleUrls: ['./new-training.component.css'],
})
export class NewTrainingComponent implements OnInit, OnDestroy {
  exercises: Exercise[] = [];
  isLoading = true;
  exercisesSubscription?: Subscription;
  selectedExerciseId: string | null = null;
  constructor(
    private readonly trainingService: TrainingService,
    private readonly languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.exercisesSubscription =
      this.trainingService.exercisesChanged.subscribe((exercises) => {
        this.exercises = exercises;
        this.isLoading = false;
      });
    this.trainingService.fetchAvailableExercises();
  }

  ngOnDestroy(): void {
    this.exercisesSubscription?.unsubscribe();
  }

  get selectedExercise(): Exercise | null {
    return this.exercises.find((exercise) => exercise.id === this.selectedExerciseId) ?? null;
  }

  get floatLabel(): 'always' | 'auto' {
    return this.languageService.language === 'en' ? 'always' : 'auto';
  }

  onStartTraining(form: NgForm) {
    this.trainingService.startExercise(form.value.exercise);
  }
}
