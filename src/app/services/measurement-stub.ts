import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { WeatherLocation } from '../models/weather-location';
import { Measurement } from '../models/measurement';
import { MeasurementService } from './measurement';

@Injectable()
export class MeasurementStubService extends MeasurementService {

  private locations: WeatherLocation[] = [
    { id: 1, city: 'Szczecin', country: 'PL', latitude: 53.4289, longitude: 14.553 },
    { id: 2, city: 'Police', country: 'PL', latitude: 53.5521, longitude: 14.5718 },
    { id: 3, city: 'Berlin', country: 'DE', latitude: 52.52, longitude: 13.405 },
    { id: 4, city: 'Praga', country: 'CZ', latitude: 50.0755, longitude: 14.4378 },
  ];

  private measurements: Measurement[] = [
    { id: 1, locationId: 1, date: '2026-12-14', celsius: 3 },
    { id: 2, locationId: 1, date: '2026-12-15', celsius: 1 },
    { id: 3, locationId: 1, date: '2026-12-16', celsius: -2 },
    { id: 4, locationId: 2, date: '2026-12-14', celsius: 2 },
    { id: 5, locationId: 2, date: '2026-12-15', celsius: 0 },
    { id: 6, locationId: 3, date: '2026-12-14', celsius: 4 },
    { id: 7, locationId: 3, date: '2026-12-15', celsius: 5 },
    { id: 8, locationId: 3, date: '2026-12-16', celsius: 2 },
    { id: 9, locationId: 4, date: '2026-12-14', celsius: -1 },
  ];

  getLocation(id: number): Observable<WeatherLocation | undefined> {
    return of(this.locations.find(l => l.id === id));
  }

  getMeasurements(locationId: number): Observable<Measurement[]> {
    return of(this.measurements.filter(m => m.locationId === locationId));
  }
}