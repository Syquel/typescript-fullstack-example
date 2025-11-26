import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app.mjs';
import { appConfig } from './app/app.config.mjs';

void await bootstrapApplication(App, appConfig);
