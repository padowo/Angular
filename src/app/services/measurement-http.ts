import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { MeasurementService } from './measurement';
import { WeatherLocation } from '../models/weather-location';
import { Measurement } from '../models/measurement';
import { API_URL } from '../api.config';

@Injectable()
export class MeasurementHttpService extends MeasurementService {
  private http = inject(HttpClient);

  getLocation(id: number): Observable<WeatherLocation | undefined> {
    return this.http.get<WeatherLocation>(`${API_URL}/locations/${id}`).pipe(
      catchError((error: HttpErrorResponse) => this.handleError<WeatherLocation | undefined>(error, undefined))
    );
  }

  getMeasurements(locationId: number): Observable<Measurement[]> {
    return this.http.get<Measurement[]>(`${API_URL}/locations/${locationId}/measurements`).pipe(
      catchError((error: HttpErrorResponse) => this.handleError<Measurement[]>(error, []))
    );
  }

  private handleError<T>(error: HttpErrorResponse, fallback: T): Observable<T> {
    if (error.status === 404) {
      console.warn('Nie znaleziono zasobu:', error.error?.message ?? error.url);
    } else if (error.status === 400) {
      console.warn('Niepoprawne dane:', error.error?.message);
    } else if (error.status === 0) {
      console.error('Brak połączenia z backendem – czy Spring działa na porcie 8080?');
    } else {
      console.error(`Błąd serwera (HTTP ${error.status}):`, error.error?.message ?? error.message);
    }
    return of(fallback);
  }
}