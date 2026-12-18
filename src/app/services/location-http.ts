import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { LocationService } from './location';
import { WeatherLocation } from '../models/weather-location';
import { API_URL } from '../api.config';

@Injectable()
export class LocationHttpService extends LocationService {
  private http = inject(HttpClient);

  getLocations(): Observable<WeatherLocation[]> {
    return this.http.get<WeatherLocation[]>(`${API_URL}/locations`).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 0) {
          console.error('Brak połączenia z backendem – czy Spring działa na porcie 8080?');
        } else {
          console.error(`Błąd pobierania lokalizacji (HTTP ${error.status}):`, error.error?.message ?? error.message);
        }
        return of([]);
      })
    );
  }
}