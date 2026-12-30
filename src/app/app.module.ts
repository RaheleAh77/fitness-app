import { inject, NgModule, provideAppInitializer } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MaterialModule } from './shared/material.module';
import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';
import { TrainingComponent } from './training/training.component';
import { NewTrainingComponent } from './training/new-training/new-training.component';
import { CurrentTrainingComponent } from './training/current-training/current-training.component';
import { PastTrainingComponent } from './training/past-training/past-training.component';
import { HomeComponent } from './home/home.component';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import {
  MaterialPersianDateAdapter,
  PERSIAN_DATE_FORMATS,
} from './shared/adapters/persian-date-adapter';
import { HeaderComponent } from './navigation/header/header.component';
import { SidenavListComponent } from './navigation/sidenav-list/sidenav-list.component';
import { StopTrainingModalComponent } from './training/current-training/stop-training-modal/stop-training-modal.component';
import { AuthService } from './auth/services/auth.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TrainingService } from './training/services/training.service';
import { TranslationPipe } from './shared/pipes/translation.pipe';
import { PersianDatePipe } from './shared/pipes/persian-date.pipe';
import { TranslatePipe } from './shared/pipes/translate.pipe';
import { ExerciseNamePipe } from './shared/pipes/exercise-name.pipe';
import { MatPaginatorIntl } from '@angular/material/paginator';
import {PersianPaginatorIntl}from './shared/adapters/persian-paginator-intl';
import {AngularFireModule} from '@angular/fire/compat';
import { environment } from 'src/environments/environment';import 'firebase/compat/firestore';
import {
  AngularFireAuthModule,
  PERSISTENCE,
} from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { UIService } from './shared/services/ui.service';
import { firstValueFrom } from 'rxjs';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    TrainingComponent,
    NewTrainingComponent,
    CurrentTrainingComponent,
    PastTrainingComponent,
    HomeComponent,
    HeaderComponent,
    SidenavListComponent,
    StopTrainingModalComponent,
    TranslationPipe,
    PersianDatePipe,
    TranslatePipe,
    ExerciseNamePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    AngularFireAuthModule,
    AngularFirestoreModule,
    AngularFireModule.initializeApp(environment.firebase),
  ],
  providers: [
    provideAppInitializer(() =>
      firstValueFrom(inject(AuthService).authState$)
    ),
    {
      provide: DateAdapter,
      useClass: MaterialPersianDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    {
      provide: MAT_DATE_FORMATS,
      useValue: PERSIAN_DATE_FORMATS,
    },
    {provide:MatPaginatorIntl,useClass:PersianPaginatorIntl},
    { provide: PERSISTENCE, useValue: 'session' },
    AuthService,
    TrainingService,
    UIService
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
