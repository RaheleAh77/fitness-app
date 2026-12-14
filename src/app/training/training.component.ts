import { Component, OnInit, signal } from '@angular/core';
import { TrainingService } from './services/training.service';

@Component({
  standalone: false,
  selector: 'app-training',
  templateUrl: './training.component.html',
  styleUrls: ['./training.component.css'],
})
export class TrainingComponent implements OnInit {
  ongoingTraining = signal(false);

  constructor(private readonly trainingService: TrainingService) {}

  ngOnInit(): void {
    this.trainingService.exerciseChanged.subscribe((exercise) => {
      if (exercise) {
        this.ongoingTraining.set(true);
      } else {
        this.ongoingTraining.set(false);
      }
    });
  }
}
