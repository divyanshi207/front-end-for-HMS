import { Component } from '@angular/core';
import { Mediservice } from '../mediservice';
import { Mediclass } from '../mediclass';

@Component({
  selector: 'app-medicinelist',
  standalone: false,
  templateUrl: './medicinelist.html',
  styleUrl: './medicinelist.css',
})
export class Medicinelist {
  medicines:Mediclass[]=[];
  constructor(private mediservice: Mediservice){

  }
  ngOnInit():void{
    this.getMedicine();
  }
  getMedicine(){
    this.mediservice.getMedicine().subscribe(data=>{
      this.medicines=data;
    });
  }
}
