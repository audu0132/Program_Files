import { Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-hook',
  templateUrl: './hook.component.html',
  styleUrls: ['./hook.component.css']
})
export class HookComponent implements OnInit, OnChanges, DoCheck{

myName: '' = "";
isChild=true;

  constructor() {
    console.log("parrent constor is called");
  }
  ngOnInit(): void {
    console.log("parent Onnginit is called ");
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("parent OnChange is called ");
  }

  ngDoCheck(){
    console.log("parent Docheck is called")
  }
  toggleChild(){
    this.isChild = !this.isChild;
  }

 
}
