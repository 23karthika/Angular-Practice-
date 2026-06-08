import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directives',
  imports: [
    CommonModule
  ],
  templateUrl: './structural-directives.html',
  styleUrl: './structural-directives.css',
})
export class StructuralDirectives 
{
    day = 'Friday';  

    isLoggedIn = false;
    age = 20;

    toggleLogin(){
      this.isLoggedIn = !this.isLoggedIn;
    }

    fruits = ['Mango', 'Apple', 'Banana', 'Grapes'];

    students = [
      { name: 'Ram', mark: 95},
      { name: 'Raj', mark: 35},
      { name: 'Priya', mark: 85},
      { name: 'Divya', mark: 75},
    ]
}
