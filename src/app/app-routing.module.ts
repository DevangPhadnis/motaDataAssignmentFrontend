import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { RaiseIncidentComponent } from './raise-incident/raise-incident.component';

const routes: Routes = [
  {
    path: '',
    component: RaiseIncidentComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
