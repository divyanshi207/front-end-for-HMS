import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointmentclass } from './appointmentclass';

@Injectable({
  providedIn: 'root',
})
export class Appointmentservice {
  constructor(private httpClinet:HttpClient){
  }

  private baseUrl="http://localhost:8080/api/v2"

  getAllAppointments():Observable<Appointmentclass[]>{
    return this.httpClinet.get<Appointmentclass[]>(`${this.baseUrl}`);
  }

  createAppointment(appointment:Appointmentclass):Observable<Appointmentclass>{
    return this.httpClinet.post<Appointmentclass>(`${this.baseUrl}/insert`,appointment);
  }

  deleteAppoinment(id:number):Observable<object>{
    return this.httpClinet.delete(`${this.baseUrl}/appointments/${id}`);
  }
}
