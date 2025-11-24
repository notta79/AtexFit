import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-contacts',
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss',
})
export class ContactsComponent {
  contactForm!: FormGroup;
  private http = inject(HttpClient);

  contactData = {
    name: '',
    email: '',
    goal: '',
    experience: '',
    message: '',
    rodo: false,
  };

  ngOnInit(): void {
    this.contactForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      message: new FormControl(''),
    });
  }

  onSubmit() {
    const formData = this.contactForm.value;

    this.sendEmail(formData);
  }

  sendEmail(data: any): void {
    const apiUrl = '/send-email';

    this.http.post(apiUrl, data).subscribe({
      next: (response) => {
        this.contactForm.reset();
      },
      error: (error) => {
        console.error('Error:', error);
      },
    });
  }

  get formControl() {
    return this.contactForm.controls;
  }
}
