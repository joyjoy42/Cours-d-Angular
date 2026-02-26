import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DemandeRvComponent } from './features/demande-rv/demande-rv.component';
import { FormDemandeComponent } from './features/demande-rv/form-demande/form-demande.component';
import { PatientRegisterComponent } from './features/patient-register/patient-register.component';

export const routes: Routes = [
  { path: 'login', redirectTo: '/dash', pathMatch: 'full' },
  {
    path: 'dash',
    component: DashboardComponent
  },
  {
    path: 'form-demande',
    component: FormDemandeComponent
  },
  {
    path: 'patient-register',
    component: PatientRegisterComponent
  },
  { path: '', redirectTo: '/dash', pathMatch: 'full' }
];
