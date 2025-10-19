import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  },
  {path:'dashboard', component:DashboardComponent},
  {
    path: '',
    redirectTo: 'auth/login',  
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'auth/login'   
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
