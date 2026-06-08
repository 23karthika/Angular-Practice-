import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Student {

  private students = [
    { name: 'Ram',    mark: 95,  present: true  },
    { name: 'Raj',    mark: 55,  present: false },
    { name: 'Priya',  mark: 85,  present: true  },
    { name: 'Divya',  mark: 35,  present: false },
    { name: 'Kaviya', mark: 100, present: true  }
  ];
  
  getAllStudents(){
    return this.students;
  }

  getPassedStudents(){
    return this.students.filter(s => s.mark >= 50)
  }

  getFailedStudents(){
    return this.students.filter(s => s.mark < 50);
  }

  getPresentStudents(){
    return this.students.filter(s => s.present === true);
  }

  getTopStudent(){
    return this.students.reduce((top,s) => s.mark > top.mark ? s : top);
  }

}
