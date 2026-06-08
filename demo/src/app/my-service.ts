import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', //makes it available app-wide
})
export class MyService {
    getMessage() {
      return "Hello from MyService!";
    }
}
