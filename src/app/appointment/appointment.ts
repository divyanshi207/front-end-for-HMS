import { Component } from '@angular/core';
import { Appointmentservice } from '../appointmentservice';
import { Appointmentclass } from '../appointmentclass';

@Component({
  selector: 'app-appointment',
  standalone: false,
  templateUrl: './appointment.html',
  styleUrl: './appointment.css',
})
export class Appointment {

  appointmnets:Appointmentclass[]=[]
  constructor(private appintmentservice:Appointmentservice){}

  ngOnInit():void{
    this.getAppointmnets();
  }
  getAppointmnets(){
    this.appintmentservice.getAllAppointments().subscribe(data=>{
    this.appointmnets=data;
    })
  }

  delete(id:number){
    this.appintmentservice.deleteAppoinment(id).subscribe(data=>{
      console.log(data);
      this.getAppointmnets();
    })
  }
}
