import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Admindash } from './admindash/admindash';
import { Appointment } from './appointment/appointment';
import { CreateAppointment } from './create-appointment/create-appointment';
import { Home } from './home/home';
import { Docdash } from './docdash/docdash';
import { Createpatient } from './createpatient/createpatient';
import { Medicinelist } from './medicinelist/medicinelist';
import { Createmedicine } from './createmedicine/createmedicine';

const routes: Routes = [
  {path:'admin', component:Admindash},
  {path:"appointmentlist",component:Appointment},
  {path:"create-appointment",component:CreateAppointment},
  {path:"home",component:Home},
  {path:"",redirectTo:'home',pathMatch:'full'},
  {path:"docdash",component:Docdash},
  {path:"createpatient",component:Createpatient},
  {path:"medicinelist",component:Medicinelist},
  {path:"addmedicine",component:Createmedicine}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
