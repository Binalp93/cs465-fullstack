import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTripComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private tripDataService = inject(TripDataService);

  submitted = signal(false);
  loaded = signal(false);
  message = signal('');

  editForm = this.formBuilder.nonNullable.group({
    _id: [''],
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
    return this.editForm.controls;
  }

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode');
    if (!tripCode) {
      alert("Something's wrong, couldn't find where I stashed tripCode!");
      this.router.navigate(['']);
      return;
    }

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (value: Trip[]) => {
        const trip = value[0];
        this.editForm.patchValue({
          ...trip,
          // date input needs yyyy-mm-dd
          start: trip.start ? new Date(trip.start).toISOString().substring(0, 10) : ''
        });
        this.editForm.controls.code.disable(); // code is the lookup key, keep it fixed
        this.loaded.set(true);
        this.message.set(`Trip ${tripCode} retrieved`);
      },
      error: (err) => {
        this.message.set(`Could not load trip ${tripCode}`);
        console.log('Error: ' + err.message);
      }
    });
  }

  onSubmit(): void {
    this.submitted.set(true);
    if (this.editForm.invalid) {
      return;
    }
    const trip: Trip = this.editForm.getRawValue();
    this.tripDataService.updateTrip(trip).subscribe({
      next: () => this.router.navigate(['']),
      error: (err) => {
        this.message.set('Could not update trip: ' + (err.error?.message || err.message));
        console.log('Error: ' + err.message);
      }
    });
  }
}