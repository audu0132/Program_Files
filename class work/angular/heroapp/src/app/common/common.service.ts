import { HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  getEmployee: any;
  printData: any;
  // getCommonService() {
  //   throw new Error('Method not implemented.');
  // }
  // getcommon() {
  //   throw new Error('Method not implemented.');
  // }

  // constructor(
  //   private http: HttpClientModule 
  // ) { }

  // printData(){
  //   console.log("this is service ")
  // }

  // getEmployee(){
  //   this.http.get('https://dummy.restapiexample.com/api/v1/employees').subcribe
  // }
}
