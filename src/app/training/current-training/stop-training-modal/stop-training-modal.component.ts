import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
} from '@angular/material/dialog';

@Component({
  standalone: false,
  selector: 'app-stop-training-modal',
  templateUrl: './stop-training-modal.component.html',
  styleUrls: ['./stop-training-modal.component.css']
})
export class StopTrainingModalComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { value: number },
    private readonly dialogRef: MatDialogRef<StopTrainingModalComponent, boolean>
  ) {}

  confirmStop(): void {
    this.dialogRef.close(true);
  }

  continueTraining(): void {
    this.dialogRef.close(false);
  }
}
