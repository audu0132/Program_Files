import { Component, OnInit } from '@angular/core';
import { CommonService } from '../common/common.service';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit{

 studentData: any[]= [
  {
    name:'rohit varpe',
    age: '21',
    add: 'nagar',
    Email: 'email123@.com'
  },
  {
    name:'virat kohali',
    age: '21',
    add: 'pune',
    Email: 'email123@.com'
  },
  {
    name:'audumbar more',
    age: '21',
    add: 'nagar',
    Email: 'email123@.com'
  },
  {
    name:'Rohit Sharma',
    age: '35',
    add: 'Mumbai',
    Email: 'email123@.com'
  },
  {
    name:'Saurabh Gandhale',
    age: '21',
    add: 'Pune',
    Email: 'email123@.com'
  }
 ]

 constructor(private commonservice:CommonService){

  commonservice.printData
 }
  ngOnInit(): void {
    this.commonservice.getEmployee
  }

 selectedProduct!: string;

  getProductVal(val:any){
    console.log(val.target.value)
    this.selectedProduct=val.target.value;
  }
}
  
