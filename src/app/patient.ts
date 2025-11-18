//patient service 
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Classpatient } from './classpatient';

@Injectable({
  providedIn: 'root',
})
export class Patient {
  constructor(private httpClient: HttpClient){}
  private baseUrl="http://localhost:8080/api/v1"

  getPateintList():Observable<Classpatient[]>{
    return this.httpClient.get<Classpatient[]>(`${this.baseUrl}`)
  }

  delete(id:number):Observable<object>{
    return this.httpClient.delete(`${this.baseUrl}/delete/${id}`)
  }

  create(patient:Classpatient):Observable<Classpatient>{
    return this.httpClient.post<Classpatient>(`${this.baseUrl}/insert`,patient)
  }

}
