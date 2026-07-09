import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { HttpService } from '../utility/http.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addemployee',
  templateUrl: './addemployee.component.html',
  styleUrls: ['./addemployee.component.css']
})
export class AddemployeeComponent implements OnInit {

  allCountry:any[]=[];

  constructor(private service:HttpService,private router:Router) { }

  ngOnInit(): void {
    this.getallcountry();
  }

  getallcountry(){
   this.service.getallcountry()
   .subscribe((respon:any)=>{
    //console.log(respon)
    this.allCountry=respon
   })
  }

  onSubmit(f:NgForm){
    let obj={
      empName:f.value.empName,
      empMob:f.value.empMob,
      department:f.value.department,
      status:f.value.status,
      country:{
        cId:f.value.country.cId
      },
      createdDate:Date.now(),
      createdBy:sessionStorage.getItem('username'),
      updatedBy:sessionStorage.getItem('username'),
      updatedDate:Date.now()
    }

    this.service.addEmployee(obj)
    .subscribe((resp)=>{
      console.log(resp)
    })
      this.router.navigate(["/home"]);
  }

}
