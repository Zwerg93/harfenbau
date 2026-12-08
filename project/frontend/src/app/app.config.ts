import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Kein zone.js mehr: Change Detection läuft über Signals/Events (kleineres Bundle, schneller).
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      // Beim Seitenwechsel wieder oben starten, Zurück-Button stellt Position wieder her, #Anker funktionieren.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // Sanfte Überblendung zwischen Seiten (View Transitions API, wo vom Browser unterstützt).
      withViewTransitions({ skipInitialTransition: true }),
      withComponentInputBinding(),
    ),
  ],
};
