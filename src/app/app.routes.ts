/*
* File: app.routes.ts
* Author: Erős István
* Copyright: 2026, Erős István
* Group: Szoft II-N
* Date: 2026-11-30
* Github: https://github.com/erosistvan/
* Licenc: MIT
*/

import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { PeriodicComponent } from './periodic-component/periodic-component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'periodic', component: PeriodicComponent },
];
