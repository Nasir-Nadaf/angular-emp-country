import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DetailComponent } from './detail/detail.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { AuthGuard } from './utility/auth.guard';
import { AddemployeeComponent } from './addemployee/addemployee.component';
import { AdduserComponent } from './adduser/adduser.component';
import { ViewallEmpComponent } from './viewall-emp/viewall-emp.component';

const routes: Routes = [
{
  path:"",redirectTo:"/login",pathMatch:"full"
},
{
  path:"login",component:LoginComponent
},
{
  path:"home",component:HomeComponent,canActivate:[AuthGuard]
},
{
  path:"details/:id",component:DetailComponent,canActivate:[AuthGuard]
},
{
  path:"addemployee",component:AddemployeeComponent,canActivate:[AuthGuard]
},
{
  path:"adduser",component:AdduserComponent
},
{
  path:"viewallEmp",component:ViewallEmpComponent,canActivate:[AuthGuard]
},
{
  path:"**",component:NotfoundComponent
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
