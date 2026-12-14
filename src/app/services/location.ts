import { Observable } from 'rxjs';
import { WeatherLocation } from '../models/weather-location';

export abstract class LocationService {
  abstract getLocations(): Observable<WeatherLocation[]>;
}