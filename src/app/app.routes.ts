import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { FormDemandeComponent } from './features/demande-rv/form-demande/form-demande.component';
import { LoginComponent } from './features/login/login.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: 'dash', component: DashboardComponent },
      { path: 'form-demande', component: FormDemandeComponent },
      { path: '', redirectTo: 'dash', pathMatch: 'full' }
    ]
  }
];
