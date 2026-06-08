import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bindings',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './bindings.html',
  styleUrl: './bindings.css',
})
export class Bindings {
  //Interpolation
  title = 'Angular Data Binding Demo';

  //Property Binding
  imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwxeCBgb07QT15tVpLCv0zubrp7VQ-lQWEOQ&s";

  //Event Binding
  counter = 0;
  increment(){
    this.counter++;
  }

  //Two-way Binding
  name = '';

}
