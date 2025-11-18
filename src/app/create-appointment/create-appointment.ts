import { Component } from '@angular/core';
import { Appointmentclass } from '../appointmentclass';
import { Appointmentservice } from '../appointmentservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-appointment',
  standalone: false,
  templateUrl: './create-appointment.html',
  styleUrl: './create-appointment.css',
})
export class CreateAppointment {

  appointmnet:Appointmentclass=new Appointmentclass();

  constructor(private appointmnetService: Appointmentservice,private router:Router){}

  saveAppointment(){
    this.appointmnetService.createAppointment(this.appointmnet).subscribe(data=>{
      console.log(data);
      this.goToAppointment();
    })
  }

  onSubmit(){
    this.saveAppointment();
  }

  goToAppointment(){
    this.router.navigate(['/appointmentlist'])
  }
}
