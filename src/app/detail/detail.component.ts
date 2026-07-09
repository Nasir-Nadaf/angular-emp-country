import { Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../model/employee';
import { HttpService } from '../utility/http.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.css']
})
export class DetailComponent implements OnInit,OnChanges {

  empobj=<Employee>{}
  imgurl:string=""
  empid!:number
  file:any
 

  @ViewChild('imgdiv') divelement!:ElementRef<HTMLDivElement>;

  constructor(private route:ActivatedRoute,private service:HttpService,private router:Router) { }


  ngOnChanges(changes: SimpleChanges): void {
    this.getdatfromurl()
  }

  ngOnInit(): void {
    this.getdatfromurl()
    
  }
  
 
  getdatfromurl(){
    this.route.paramMap
    .subscribe((param:any)=>{
      //console.log(param.get("id"))
      this.grtparticulardata(param.get('id'));
      
    })
  }
  grtparticulardata(id:any){
    this.empid=id
    this.imgurl=`http://localhost:8090/employee/get-img/${this.empid}`
      this.service.getparticulardata(id)
      .subscribe((response:any)=>{
        //console.log(response)

        this.empobj=response
        console.log(this.empobj)
      })
  }

  OnUpdate(){
    
  }

  onImage(data:any){
     this.file=data.target.files[0];
    this.service.uploadImage(this.empid,this.file)
    .subscribe(resp=>{
      this.router.navigateByUrl('/RefreshComponent', { skipLocationChange: true }).then(() => {
    this.router.navigate(['details',this.empid]);
}); 
    });
   
  }
  

}
