import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TmpformComponent } from './tmpform/tmpform.component';
import { HomeComponent } from './home/home.component';
import { CopoComponent } from './copo/copo.component';

const routes: Routes = [

  // {
  //   path:'tmpform',
  //   component:TmpformComponent
  // }, {
  //   path:'home',
  //   component:HomeComponent
  // },

  // {
  //   path:'copo',
  //   component:CopoComponent
  // }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
