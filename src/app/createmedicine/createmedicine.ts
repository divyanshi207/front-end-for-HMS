import { Component } from '@angular/core';
import { Mediclass } from '../mediclass';
import { Mediservice } from '../mediservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-createmedicine',
  standalone: false,
  templateUrl: './createmedicine.html',
  styleUrl: './createmedicine.css',
})
export class Createmedicine {


  medicine:Mediclass=new Mediclass();
  constructor(private medicineservice:Mediservice, private router:Router){

  }
  saveMedi(){
    this.medicineservice.createMedi(this.medicine).subscribe(data=>{
      console.log(data)
      this.gotoviewmed();
    })
  }
  gotoviewmed(){
    this.router.navigate(['/medicinelist'])
  }
  onSubmit(){
      this.saveMedi();
  }
}
