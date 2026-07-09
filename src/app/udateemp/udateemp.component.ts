import { Component, Input, OnInit } from '@angular/core';
import { Employee } from '../model/employee';
import { HttpService } from '../utility/http.service';

@Component({
  selector: 'app-udateemp',
  templateUrl: './udateemp.component.html',
  styleUrls: ['./udateemp.component.css']
})
export class UdateempComponent implements OnInit {

  @Input() parentdata:Employee=<Employee>{};
  allCountry:any[]=[];
  issubmitDissabled:boolean=true;
  backendResponse:string='';
 
  constructor(private service:HttpService) { }

  GetAllCountry(){
    this.service.getallcountry()
    .subscribe((response:any)=>{
      this.allCountry=response;
    })
}


  ngOnInit(): void {
    // console.log(this.parentdata)
    this.GetAllCountry();
  }

  onupdate(){
     
    this.parentdata.updatedBy=sessionStorage.getItem("username");
    this.parentdata.updatedDate=Date.now();
    this.service.UpdateData(this.parentdata)
    .subscribe((response)=>{
      this.issubmitDissabled=false;
      this.backendResponse=response;
    })
  }

}
