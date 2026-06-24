import { AfterContentInit, Component, ContentChild, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-life',
  templateUrl: './life.component.html',
  styleUrls: ['./life.component.css']
})
export class LifeComponent implements OnInit, OnDestroy, OnChanges, AfterContentInit{
  isChild: any;
  
  counter= 0;
  Interavl:any;

  @Input()
  myName: "" = "";

  @ContentChild('projectContent') projectedContent:any;

  constructor() {
    console.log("child is called ")
    
  }
  ngOnInit(): void {
  console.log("child OnInit is called")
  console.log('OnInit -'+ this.projectedContent);
  
  // this.Interavl=setInterval(() =>{
  //     this.counter=this.counter+1;
  //     console.log(this.counter)
  //   }, 1000);
  }
   
  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    console.log("Child OnChange is called ");
    console.log('OnChange -'+ this.projectedContent);
  
  }

  ngDoCheck(){
    console.log("Child Docheck is called");
    console.log('Docheck -'+ this.projectedContent);
  
  }

  ngOnDestroy() {
    clearInterval(this.Interavl)
    console.log("child Ondestroy is called");
    console.log('OnDestroy -'+ this.projectedContent);
  
  }

  ngAfterContentInit(): void {
      console.log("IN After Content Init Called ")
      console.log('AfterContentInit -'+ this.projectedContent);
  
  }
}
