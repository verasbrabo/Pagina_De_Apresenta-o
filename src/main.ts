import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { rotas } from './app/rotas';
import { App } from './app/app';

bootstrapApplication(App, { providers: [provideRouter(rotas, withHashLocation())] }).catch((erro: unknown) => console.error(erro));
