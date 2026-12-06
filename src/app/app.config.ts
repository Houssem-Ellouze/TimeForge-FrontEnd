import { ApplicationConfig, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { provideNativeDateAdapter } from '@angular/material/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { initPlatformAuth } from './platform/keycloak';
import { platformAuthInterceptor } from './platform/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(), // Required for Toastr animations
    provideToastr(),
    provideNativeDateAdapter(), // Add this for Material Datepicker
    // Un seul HttpClient pour toute l'application, avec le jeton Keycloak sur les appels à la plateforme.
    provideHttpClient(withInterceptors([platformAuthInterceptor])),
    // Session Keycloak reprise (ou non) avant le premier écran : les gardes de route savent qui est connecté.
    provideAppInitializer(initPlatformAuth),
  ]
};
