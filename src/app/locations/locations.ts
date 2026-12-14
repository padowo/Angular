import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { LocationService } from '../services/location';
import { WeatherLocation } from '../models/weather-location';

@Component({
  selector: 'app-locations',
  imports: [
    RouterLink,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatIconModule
  ],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class LocationsComponent implements OnInit {
  private locationService = inject(LocationService);

  locations = signal<WeatherLocation[]>([]);
  variant = signal<'v1' | 'v2'>('v1');

  displayedColumns: string[] = ['id', 'city', 'country', 'latitude', 'longitude', 'actions'];

  ngOnInit(): void {
    this.locationService.getLocations().subscribe(data => {
      this.locations.set(data);
    });
  }
}