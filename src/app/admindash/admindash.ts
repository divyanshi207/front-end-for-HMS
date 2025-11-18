import { Component } from '@angular/core';
import { Patient } from '../patient';
import { Classpatient } from '../classpatient';

@Component({
  selector: 'app-admindash',
  standalone: false,
  templateUrl: './admindash.html',
  styleUrl: './admindash.css',
})
export class Admindash {
  patients:Classpatient[]=[];
  constructor(private patientService:Patient){
  }
  ngOnInit():void{
    this.getPateint();
  }
  getPateint(){
    this.patientService.getPateintList().subscribe(data=>{
      this.patients=data;
    })
  }

  delete(id:number){
    this.patientService.delete(id).subscribe(data=>{
      console.log("deleted");
      this.getPateint();
    })
  }
}
