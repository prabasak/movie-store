import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    // MODERN: withComponentInputBinding() maps route params to component inputs/signals
    // withViewTransitions() enables smooth page transitions
    provideRouter(routes, withComponentInputBinding(), withViewTransitions())
  ]
};
