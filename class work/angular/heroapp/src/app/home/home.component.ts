import { Component, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit{
  test = 'Welcome';
  @Input() studentData :any;

ischeck: boolean = true;
occupation:string = 'teacher';
Alexa: any;
tv: any;
Mobile: any;
Laptop: any;
TV: any;
teacher: any;
lawyer: any;
desiner: any;
developer: any;
  constructor () { 
    
  }
  ngOnInit(): void {
    console.log('child',this.studentData)
     }

     public childData($event: any): void{
      console.log($event);
     }















  // selectedProduct: string | undefined;

  // getProductVal (val:any)
  // {
  //   console.log(val.target.value)
  //   this.selectedProduct = val.target.value;
  // }
}
