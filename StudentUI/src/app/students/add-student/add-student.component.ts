import { Component } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student.service';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-student.component.html',
  styleUrl: './add-student.component.css'
})
export class AddStudentComponent {
  student: Student = {id: 0, firstName: "", lastName: "", rollNumber: null, gender: ""};

  constructor(private studentService: StudentService, private router: Router){}

  onSubmit(form:NgForm){
    if(form.invalid)
      return;
    
    
    this.studentService.addStudent(this.student).subscribe({
      next: () => {
        alert("Student Added Succesfully");
        this.router.navigate(['/list']);
      },
      error: () => {
        alert("Something went wrong. Please try again.");
      }
    });
  }
}
