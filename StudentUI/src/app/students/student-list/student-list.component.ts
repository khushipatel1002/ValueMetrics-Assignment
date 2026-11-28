import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-student-list',
  imports: [NgFor],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent implements OnInit{

  studentList: Student[] = [];

  constructor(private studentService:StudentService){}  

  ngOnInit(): void {
    this.loadStudent();
  }

  loadStudent(){
    this.studentService.getAllStudents().subscribe(res => {
      this.studentList = res;
    })
  }

  onDelete(id:number){
    this.studentService.deleteStudent(id).subscribe(() => this.loadStudent());
  }
}
