import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Userservice {
  private users = ['Alice', 'Bob', 'Charlie'];

  getUsers(){
    return this.users;
  }
}
