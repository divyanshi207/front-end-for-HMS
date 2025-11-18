import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Admindash } from './admindash/admindash';
import { HttpClientModule } from '@angular/common/http';
import { Appointment } from './appointment/appointment';
import { CreateAppointment } from './create-appointment/create-appointment';
import { FormsModule } from '@angular/forms';
import { Home } from './home/home';
import { Docdash } from './docdash/docdash';
import { Createpatient } from './createpatient/createpatient';
import { Medicinelist } from './medicinelist/medicinelist';
import { Createmedicine } from './createmedicine/createmedicine';

@NgModule({
  declarations: [
    App,
    Admindash,
    Appointment,
    CreateAppointment,
    Home,
    Docdash,
    Createpatient,
    Medicinelist,
    Createmedicine
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
