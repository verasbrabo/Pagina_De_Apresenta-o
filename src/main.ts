import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { rotas } from './app/rotas';
import { App } from './app/app';

// Cada rota posiciona a seção depois da renderização, inclusive ao avançar pelo histórico.
history.scrollRestoration = 'manual';

bootstrapApplication(App, { providers: [provideRouter(rotas, withHashLocation())] }).catch((erro: unknown) => console.error(erro));
