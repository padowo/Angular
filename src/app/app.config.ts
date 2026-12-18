import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { LocationService } from './services/location';
import { LocationHttpService } from './services/location-http';
import { MeasurementService } from './services/measurement';
import { MeasurementHttpService } from './services/measurement-http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: LocationService, useClass: LocationHttpService },
    { provide: MeasurementService, useClass: MeasurementHttpService },
  ]
};