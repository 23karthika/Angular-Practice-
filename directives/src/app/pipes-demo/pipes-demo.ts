import { CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { MarkGradePipe } from '../pipes/mark-grade-pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [
    UpperCasePipe, LowerCasePipe, TitleCasePipe,
    DecimalPipe, CurrencyPipe, PercentPipe,
    DatePipe, SlicePipe, JsonPipe, MarkGradePipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  name = 'ram kumar';
  amount = 1500;
  marks = 0.85;
  today = new Date();
  rating = 1234567.89;

  student = {
    name: 'Ram',
    mark: 95,
    city: 'Chennai'
  };

  fruits = ['Mango', 'Apple', 'Banana', 'Grapes', 'Orange'];

  studentMarks = [95, 75, 60, 45, 88];
}
