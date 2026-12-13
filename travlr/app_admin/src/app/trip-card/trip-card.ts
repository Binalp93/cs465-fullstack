import { Component, inject, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [DatePipe],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCardComponent {
  private router = inject(Router);
  private tripDataService = inject(TripDataService);
  private authenticationService = inject(AuthenticationService);

  trip = input.required<Trip>();
  deleted = output<void>();

  isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  deleteTrip(trip: Trip): void {
    if (!confirm(`Delete trip ${trip.code} - ${trip.name}?`)) {
      return;
    }
    this.tripDataService.deleteTrip(trip.code).subscribe({
      next: () => this.deleted.emit(),
      error: (err) => console.log('Error: ' + err.message)
    });
  }
}