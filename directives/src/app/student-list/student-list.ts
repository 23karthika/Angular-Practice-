import { CommonModule, NgClass, NgFor, NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Student } from '../services/student';

@Component({
  selector: 'app-student-list',
  imports: [
    NgClass,
    CommonModule
  ],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList implements OnInit {
    
    students: any[] = [];
    topStudent: any;

    constructor(private studentService: Student){

    }

    ngOnInit(): void {
      this.students = this.studentService.getAllStudents();
      this.topStudent = this.studentService.getTopStudent();
    }



}
