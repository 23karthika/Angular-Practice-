import { Component } from '@angular/core';
import { MyService } from '../my-service';

@Component({
  selector: 'app-component1',
  imports: [],
  templateUrl: './component1.html',
  styleUrl: './component1.css',
})
export class Component1 {
    message: string;

    constructor(private myService: MyService){
      this.message = this.myService.getMessage();
    }
}
