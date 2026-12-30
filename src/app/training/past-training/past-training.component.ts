import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TrainingService } from '../services/training.service';
import { MatTableDataSource } from '@angular/material/table';
import { Exercise } from '../models/exercise.model';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subscription } from 'rxjs';
import { LanguageService } from 'src/app/shared/services/language.service';

@Component({
  standalone: false,
  selector: 'app-past-training',
  templateUrl: './past-training.component.html',
  styleUrls: ['./past-training.component.css'],
})
export class PastTrainingComponent implements OnInit, AfterViewInit,OnDestroy {
  displayedColumns: string[] = [
    'name',
    'duration',
    'calories',
    'date',
    'state',
  ];
  dataSource = new MatTableDataSource<Exercise>();
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  private readonly subscriptions = new Subscription();

  constructor(
    private readonly trainingService: TrainingService,
    private readonly snackBar: MatSnackBar,
    private readonly languageService: LanguageService
  ) {}

  ngOnInit(): void {
    this.subscriptions.add(
      this.trainingService.finishedExChanged.subscribe((exercises: Exercise[]) => {
        this.dataSource.data = exercises;
      })
    );
    this.subscriptions.add(
      this.trainingService.finishedExercisesError.subscribe(() => {
        this.snackBar.open(
          this.languageService.translate('history.loadFailed'),
          '',
          { duration: 5000 }
        );
      })
    );
    this.trainingService.fetchCompleteOrCancelExercises();
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;

    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
