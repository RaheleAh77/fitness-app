import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
} from '@angular/material/dialog';
import { StopTrainingModalComponent } from './stop-training-modal.component';

describe('StopTrainingModalComponent', () => {
  let fixture: ComponentFixture<StopTrainingModalComponent>;
  let dialogRef: jasmine.SpyObj<
    MatDialogRef<StopTrainingModalComponent, boolean>
  >;

  beforeEach(async () => {
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [StopTrainingModalComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: { value: 42 } },
        { provide: MatDialogRef, useValue: dialogRef },
      ],
    })
      .overrideComponent(StopTrainingModalComponent, {
        set: {
          template:
            '<button (click)="confirmStop()">Yes</button>' +
            '<button (click)="continueTraining()">No</button>',
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(StopTrainingModalComponent);
    fixture.detectChanges();
  });

  it('closes with confirmation when Yes is clicked', () => {
    fixture.nativeElement.querySelector('button').click();

    expect(dialogRef.close).toHaveBeenCalledOnceWith(true);
  });

  it('closes without confirmation when No is clicked', () => {
    fixture.nativeElement.querySelectorAll('button')[1].click();

    expect(dialogRef.close).toHaveBeenCalledOnceWith(false);
  });
});
