import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent {
  bookingForm!: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.bookingForm = new FormGroup({
      clientName: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
      ]),
      clientPhone: new FormControl('', [
        Validators.required,
        Validators.pattern('^[\\s\\d\\+\\-\\(\\)]*$'),
      ]),
    });
  }

  onConfirm(): void {
    if (this.bookingForm.valid) {
      this.dialogRef.close({
        confirmed: true,
        slotData: this.data,
        clientData: this.bookingForm.value,
      });
    } else {
      this.bookingForm.markAllAsTouched();
    }
  }

  get formControls() {
    return this.bookingForm.controls;
  }
}
