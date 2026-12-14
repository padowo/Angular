import { Observable } from 'rxjs';
import { WeatherLocation } from '../models/weather-location';
import { Measurement } from '../models/measurement';

export abstract class MeasurementService {
  abstract getLocation(id: number): Observable<WeatherLocation | undefined>;
  abstract getMeasurements(locationId: number): Observable<Measurement[]>;
}