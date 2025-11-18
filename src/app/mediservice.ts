import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mediclass } from './mediclass';

@Injectable({
  providedIn: 'root',
})
export class Mediservice {
  constructor(private httpclient:HttpClient){

  }

  private baseUrl="http://localhost:8080/api/v3";

  getMedicine():Observable<Mediclass[]>{
    return this.httpclient.get<Mediclass[]>(`${this.baseUrl}`);
  }

  createMedi(medicine:Mediclass):Observable<Mediclass>{
    return this.httpclient.post<Mediclass>(`${this.baseUrl}/insert`, medicine)
  }
}
