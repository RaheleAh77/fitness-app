import {
  BehaviorSubject,
  combineLatest,
  Subject,
  Subscription,
  timeout,
} from 'rxjs';
import { Exercise } from '../models/exercise.model';
import {
  AngularFirestore,
  AngularFirestoreCollection,
} from '@angular/fire/compat/firestore';
import {
  EnvironmentInjector,
  Injectable,
  NgZone,
  runInInjectionContext,
} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TrainingService {
  exerciseChanged = new Subject<Exercise | null>();
  // An empty catalog is a usable initial UI state. A plain Subject leaves
  // late or failed Firestore requests as `null`, which blocks the page.
  exercisesChanged = new BehaviorSubject<Exercise[]>([]);
  private availableExercises: Exercise[] = [];
  finishedExChanged = new Subject<Exercise[]>();
  finishedExercisesError = new Subject<unknown>();

  constructor(
    private readonly db: AngularFirestore,
    private readonly injector: EnvironmentInjector,
    private readonly ngZone: NgZone
  ) {}

  private finishedExercisesSub?: Subscription;
  private availableExercisesSub?: Subscription;

  // AngularFirestore.collection() constructs an AngularFirestoreCollection
  // whose field initializer calls inject(EnvironmentInjector). That only
  // works inside an injection context, so `new` must happen via
  // runInInjectionContext instead of a plain (ngOnInit-time) call.
  private collection<T>(path: string): AngularFirestoreCollection<T> {
    return runInInjectionContext(this.injector, () =>
      this.db.collection<T>(path)
    );
  }

  private readonly exercises: Exercise[] = [];

  private runningExercise!: Exercise | null;

  fetchAvailableExercises() {
    // One-shot get() instead of the snapshotChanges() listener: the compat
    // listener pipeline emits outside the Angular zone and does not
    // reliably deliver here, leaving subscribers on `null` (infinite
    // spinner). The exercises catalog is static reference data, so a
    // single fetch is enough. ngZone.run guards emission regardless of
    // the zone the Firestore promise resolves in, and the error path
    // emits [] so a failed fetch (e.g. permission-denied) stops the
    // spinner instead of hanging forever.
    this.availableExercisesSub?.unsubscribe();
    this.availableExercisesSub = this.collection<Exercise>('exercises')
      .get()
      .pipe(timeout({ first: 10_000 }))
      .subscribe({
        next: (snapshot) => {
          this.ngZone.run(() => {
            this.availableExercises = snapshot.docs.map((doc) => ({
              ...doc.data(),
              id: doc.id,
            }));
            this.exercisesChanged.next([...this.availableExercises]);
          });
        },
        error: (error) => {
          console.error('Failed to load exercises:', error);
          this.ngZone.run(() => {
            this.availableExercises = [];
            this.exercisesChanged.next([]);
          });
        },
      });
  }

  startExercise(selectedId: string) {
    this.runningExercise = this.availableExercises.find(
      (ex) => ex.id === selectedId
    )!;
    this.exerciseChanged.next({ ...this.runningExercise });
  }

  getRunnigExercise() {
    return { ...this.runningExercise };
  }

  async completeExecise(): Promise<void> {
    await this.addDataToDatabase({
      ...this.runningExercise!,
      date: new Date(),
      state: 'completed',
    });
    this.runningExercise = null;
    this.exerciseChanged.next(null);
    console.log(this.exercises);
  }

  async cancelExercise(progress: number): Promise<void> {
    await this.addDataToDatabase({
      ...this.runningExercise!,
      date: new Date(),
      state: 'canceled',
      duration: this.runningExercise?.duration! * (progress / 100),
      calories: this.runningExercise?.calories! * (progress / 100),
    });
    this.runningExercise = null;
    this.exerciseChanged.next(null);
    console.log(this.exercises);
  }

  fetchCompleteOrCancelExercises() {
    this.finishedExercisesSub?.unsubscribe();
    this.fetchAvailableExercises();
    this.finishedExercisesSub = combineLatest([
      this.collection<Exercise>('finishedExercises').valueChanges(),
      this.exercisesChanged,
    ]).subscribe({
      next: ([exercises, availableExercises]) => {
        const englishNamesById = new Map(
          availableExercises.map((exercise) => [exercise.id, exercise.nameEn])
        );
        const englishNamesByName = new Map(
          availableExercises.map((exercise) => [exercise.name, exercise.nameEn])
        );
        this.ngZone.run(() => {
          this.finishedExChanged.next(
            exercises.map((exercise) => ({
              ...exercise,
              nameEn:
                englishNamesById.get(exercise.id) ??
                englishNamesByName.get(exercise.name) ??
                exercise.nameEn,
            }))
          );
        });
      },
      error: (error: unknown) => {
        console.error('Failed to load workout history:', error);
        this.ngZone.run(() => this.finishedExercisesError.next(error));
      },
    });
  }

  private addDataToDatabase(exercise: Exercise): Promise<void> {
    return this.collection<Exercise>('finishedExercises')
      .add(exercise)
      .then(() => undefined);
  }
}
