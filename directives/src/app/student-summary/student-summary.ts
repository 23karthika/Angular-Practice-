import { Component, OnInit } from '@angular/core';
import { Student } from '../services/student';

@Component({
  selector: 'app-student-summary',
  imports: [],
  templateUrl: './student-summary.html',
  styleUrl: './student-summary.css',
})
export class StudentSummary implements OnInit {

    totalStudents: number = 0;
    passedStudents: number = 0;
    failedStudents: number = 0;
    presentStudents: number = 0;

    constructor(private studentService: Student){

    }

    ngOnInit() {
    this.totalStudents   = this.studentService.getAllStudents().length;
    this.passedStudents  = this.studentService.getPassedStudents().length;
    this.failedStudents  = this.studentService.getFailedStudents().length;
    this.presentStudents = this.studentService.getPresentStudents().length;
  }
}
