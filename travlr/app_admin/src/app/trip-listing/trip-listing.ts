import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TripCardComponent } from '../trip-card/trip-card';
import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-listing',
  imports: [TripCardComponent],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListingComponent implements OnInit {
  private tripDataService = inject(TripDataService);
  private router = inject(Router);

  trips = signal<Trip[]>([]);
  message = signal('');

  ngOnInit(): void {
    this.getTrips();
  }

  getTrips(): void {
    this.message.set('Searching for trips...');
    this.tripDataService.getTrips().subscribe({
      next: (data: Trip[]) => {
        this.trips.set(data);
        this.message.set(data.length > 0 ? `There are ${data.length} trips available.` : 'No trips found.');
      },
      error: (err) => {
        this.trips.set([]);
        this.message.set('Could not load trips. Is the Express server running on port 3000?');
        console.log('Error: ' + err.message);
      }
    });
  }

  addTrip(): void {
    this.router.navigate(['add-trip']);
  }
}