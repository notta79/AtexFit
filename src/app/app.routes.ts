import { Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    title: 'APEX FIT | Trener osobisty',
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full',
  },
];
