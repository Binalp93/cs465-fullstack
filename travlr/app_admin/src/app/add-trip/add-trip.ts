import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-add-trip',
  imports: [ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTripComponent {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private tripDataService = inject(TripDataService);

  submitted = signal(false);
  message = signal('');

  addForm = this.formBuilder.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    length: ['', Validators.required],
    start: ['', Validators.required],
    resort: ['', Validators.required],
    perPerson: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required]
  });

  get f() {
    return this.addForm.controls;
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.addForm.invalid) {
      return;
    }
    const trip: Trip = this.addForm.getRawValue();
    this.tripDataService.addTrip(trip).subscribe({
      next: () => this.router.navigate(['']),
      error: (err) => {
        this.message.set('Could not add trip: ' + (err.error?.message || err.message));
        console.log('Error: ' + err.message);
      }
    });
  }
}