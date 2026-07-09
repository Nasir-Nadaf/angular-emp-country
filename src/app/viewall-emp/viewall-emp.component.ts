import { Component, OnInit } from '@angular/core';
import { Employee } from '../model/employee';
import { HttpService } from '../utility/http.service';

@Component({
  selector: 'app-viewall-emp',
  templateUrl: './viewall-emp.component.html',
  styleUrls: ['./viewall-emp.component.css']
})
export class ViewallEmpComponent implements OnInit {

  constructor(private service:HttpService) { }
  empdata:any[]=[];

  ngOnInit(): void {
    this.getallemp()
  }

  getallemp(){
    this.service.getallemp()
    .subscribe((respo:any)=>{
      this.empdata=respo
    })
  }


  OnUpdate(){}

}
