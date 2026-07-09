import { Component, OnInit, TemplateRef } from '@angular/core';
import { HttpService } from '../utility/http.service';
import { Employee } from '../model/employee';
import { BsModalService,BsModalRef } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  empdata:any[]=[];
  empobj=<Employee>{};
  isradiocheck:boolean=false;
  modalRef!:BsModalRef;
  file:any;
  isfileupload:string=''
  isdelete:string=''
  isdown:string='';

  config = {
    animated: true,
    
    ignoreBackdropClick: true,
    class: "alert alert-danger"
  };
  modalservice: any;

  constructor(private service:HttpService, private modelservice:BsModalService
               , private rout:Router) { }

  ngOnInit(): void {
    this.getallemp();
  }

  getallemp(){
    this.service.getallemp()
    .subscribe((response:any)=>{
     // console.log(response)
      this.empdata=response

    })
  }

  radioselect(){
    if(this.isradiocheck)
    return true
    else
    return false
  }

  onRadio(item:any){
   // console.log(item)
    this.empobj=item;
    this.isradiocheck=true;
  }

  onUpdate(popup:TemplateRef<any>){
    if(this.radioselect()){
      this.modalRef = this.modelservice.show(popup, this.config);
    }else{
      alert("pleaze select record");
    }
  }


  fileSelcted(data:any){

   this.file=data.target.files[0];
   

  }
  onUpload(){
    if(this.file==null){
      this.isfileupload="please select xl file"
    }else{
      this.service.uploadfile(this.file)
      .subscribe((response:any)=>{
      this.isfileupload=response

      this.getallemp();
    })
    } 
  }

  onDelete(eid:number){
    this.service.deleteEmployee(eid)
    .subscribe((response)=>{

      this.isdelete=response

      this.getallemp();

    })
  }

  onview(){
    this.rout.navigate(['viewallEmp'])
  }

 

}
