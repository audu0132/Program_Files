import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { CommonService } from './common/common.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'heroapp';
  myName="";
  data: any[]= [{name: 'audumbar', add: 'nagar'}];

  @Output() myData = new EventEmitter<string>();
  constructor() {}

  public btnclick(): void{
    this.myData.emit('this text is frno child compo')
  }
}
