import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usd'
})
export class UsdPipe implements PipeTransform {

  transform(value: number, ...args: number[]): unknown {
    const [x]=args;
    return value*x;
  }

}
