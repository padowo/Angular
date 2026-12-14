import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationService } from '../services/location';
import { WeatherLocation } from '../models/weather-location';

@Component({
  selector: 'app-locations',
  imports: [RouterLink],
  templateUrl: './locations.html',
  styleUrl: './locations.css'
})
export class LocationsComponent implements OnInit {
  private locationService = inject(LocationService);

  locations = signal<WeatherLocation[]>([]);

  ngOnInit(): void {
    this.locationService.getLocations().subscribe(data => {
      this.locations.set(data);
    });
  }
}