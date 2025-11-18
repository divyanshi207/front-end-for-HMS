import { Component } from '@angular/core';
import { Classpatient } from '../classpatient';
import { Patient } from '../patient';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-createpatient',
  standalone: false,
  templateUrl: './createpatient.html',
  styleUrl: './createpatient.css',
})
export class Createpatient {

  patient:Classpatient=new Classpatient();

  constructor(private patientSercive:Patient, private router:Router){

  }

  savePatient(){
    this.patientSercive.create(this.patient).subscribe(data=>{
      console.log(data);
      this.goToPatient();
    })
  }
  onSubmit(){
    this.savePatient();
  }

  goToPatient(){
    this.router.navigate(['/docdash'])
  }
}
