import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-user-list',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  title = 'Angular Demo';
  isLoggedIn = true;
  users = ['Alice', 'Bob', 'Charlie'];
  newUser = '';

  addUser(){
    var newUser = "Kathika";
    if(this.newUser.trim()){
      this.users.push(newUser);
      this.users.push(this.newUser);
    }
    // if(newUser.trim()){
    //   users.push(newUser);
    // }
  }
}
