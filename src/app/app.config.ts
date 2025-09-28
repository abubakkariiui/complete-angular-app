import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { loadingInterceptor } from './interceptors/loading.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { API_CONFIG, FEATURE_FLAGS } from './components/dependency-injection/di-demo.component';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideHttpClient(
      withInterceptors([loadingInterceptor, errorInterceptor]),
      withFetch()
    ),
    provideAnimations(),
    provideClientHydration(withEventReplay()),
    // DI Demo injection tokens - moved to root level to fix circular dependency
    {
      provide: API_CONFIG,
      useValue: {
        baseUrl: 'https://api.example.com',
        timeout: 5000,
        retries: 3
      }
    },
    {
      provide: FEATURE_FLAGS,
      useValue: {
        enableNewFeature: true,
        enableBetaMode: false,
        maxCacheSize: 5
      }
    }
  ]
};
