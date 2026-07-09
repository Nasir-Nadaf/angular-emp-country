export interface Employee{
    
    empId:number;
    empName:string;
    department:string;
    status:string;
    empMob:number;
    emailId:string;
    country:{
        cId:number,
        cName:string
    }
    createdDate:number;
    createdBy:string|null;
    updatedDate:number;
    updatedBy:string|null;  
  
  }