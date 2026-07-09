import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { Employee } from '../model/employee';
@Injectable({
  providedIn: 'root'
})
export class HttpService {
 
 
 
 


  baseurl:string='http://localhost:8090/registration/'

  constructor(private http:HttpClient) { }

  login(obj:any){
    return (this.http.post(`${this.baseurl}login`,obj))
  }

  getallemp(){
    return (this.http.get(`http://localhost:8090/employee/get-all-employee`));
  }

  getparticulardata(id:any){
    return (this.http.get(`http://localhost:8090/employee/get-employee-by-id/${id}`))
  }

  getallcountry(){
   return (this.http.get(`http://localhost:8090/country/getallCountry`))
  }

  addEmployee(obj:any){
    return (this.http.post('http://localhost:8090/employee/save-employee',obj,{responseType:"text"}))
  }

  UpdateData(obj:any) {
    return (this.http.put(`http://localhost:8090/employee/update-employee`,obj,{responseType:"text"}));
  }

  uploadfile(file:any){
    let username=sessionStorage.getItem("username");
    let formdata=new FormData();
    formdata.append('myFile',file);

    return (this.http.post(`http://localhost:8090/employee/import-sheet/${username}`,formdata,{responseType:"text"}));

  }

  deleteEmployee(eid: number) {
    return (this.http.delete(`http://localhost:8090/employee/delete-employee-by-id/${eid}`,{responseType:"text"}));
  }

  uploadImage(id:number, file: any) {
    let formdata=new FormData();
    formdata.append('myFile',file);
    return (this.http.post(`http://localhost:8090/employee/upload-img/${id}`,formdata,{responseType:"text"}))
  }

 
}
