import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-copo',
  templateUrl: './copo.component.html',
  styleUrls: ['./copo.component.css']
})
export class CopoComponent implements OnInit, OnChanges {

@Input() title : any; 

  constructor(){
    console.log("constuctor call", this.title);
  }
  
  ngOnInit(): void {
      console.log("ONinit call", this.title);

  }
  ngOnChanges(): void {
    console.log("OnChanges call", this.title);
  }

}
