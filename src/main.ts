import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { importProvidersFrom } from '@angular/core';
import { CalendarModule, CalendarDateFormatter, CalendarUtils } from 'angular-calendar';
import { DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

// Bootstrap the application with updated providers
bootstrapApplication(AppComponent, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    importProvidersFrom(
      CalendarModule.forRoot({
        provide: DateAdapter,
        useFactory: adapterFactory,
      })
    ),
    // Explicit providers if needed
    { provide: CalendarUtils, useClass: CalendarUtils },
    { provide: CalendarDateFormatter, useClass: CalendarDateFormatter }
  ]
}).catch((err) => console.error(err));
