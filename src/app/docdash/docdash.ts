import { Component } from '@angular/core';
import { Patient } from '../patient';
import { Classpatient } from '../classpatient';

@Component({
  selector: 'app-docdash',
  standalone: false,
  templateUrl: './docdash.html',
  styleUrl: './docdash.css',
})
export class Docdash {

  constructor(private patientservice:Patient){

  }
  patients:Classpatient[]=[];


  ngOnInit():void{
    this.getPatients();
  }
  getPatients(){
    return this.patientservice.getPateintList().subscribe(data=>{
      this.patients=data;
    })
  }
}
