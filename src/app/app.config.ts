import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { LocationService } from './services/location';
import { LocationStubService } from './services/location-stub';
import { MeasurementService } from './services/measurement';
import { MeasurementStubService } from './services/measurement-stub';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LocationService, useClass: LocationStubService },
    { provide: MeasurementService, useClass: MeasurementStubService },
  ]
};