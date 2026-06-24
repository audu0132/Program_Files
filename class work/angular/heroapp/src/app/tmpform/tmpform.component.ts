import { Component } from '@angular/core';
import { NgForm, Validators } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tmpform',
  templateUrl: './tmpform.component.html',
  styleUrls: ['./tmpform.component.css']
})
export class TmpformComponent {


  employeelogin: any = this.fb.group({
    username : ['', Validators.required],
    email: ['', Validators.required],
    number: ['', Validators.required],
    bod: ['', Validators.required],
    address: ['', Validators.required],
    addressLine2: ['', Validators.required],
    city: ['', Validators.required],
    gender: ['', Validators.required],
    country: ['', Validators.required],
    employeeId: ['', Validators.required],
    region:['', Validators.required],
    password : ['', Validators.required],
    repassword: ['', Validators.required]
  })
  constructor(private fb : FormBuilder){
    
 }
    submitForm(){
      console.log(this.employeelogin.valid);
      console.log(this.employeelogin);
  }




}
