import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { WeatherLocation } from '../models/weather-location';
import { LocationService } from './location';

@Injectable()
export class LocationStubService extends LocationService {

  private locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL', latitude: 53.4289, longitude: 14.553 },
    { id: 2, city: 'Police', country: 'PL', latitude: 53.5521, longitude: 14.5718 },
    { id: 3, city: 'Berlin', country: 'DE', latitude: 52.52, longitude: 13.405 },
    { id: 4, city: 'Praga', country: 'CZ', latitude: 50.0755, longitude: 14.4378 },
  ];

  getLocations(): Observable<WeatherLocation[]> {
    return of(this.locations);
  }
}