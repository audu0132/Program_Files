import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appRedEI]'
})
export class RedEIDirective {

  constructor(el:ElementRef) { 
    el.nativeElement.style.color="red"
  }

}
