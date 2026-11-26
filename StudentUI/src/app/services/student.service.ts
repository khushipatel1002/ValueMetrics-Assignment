import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Student } from '../models/student';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private API_URL = 'https://localhost:7056/api/Student/'

  constructor(private http: HttpClient) { }

  getAllStudents():Observable<Student[]>{
    return this.http.get<Student[]>(this.API_URL+'GetAllStudents');
  }

  addStudent(student:Student){
    return this.http.post<Student>(this.API_URL+'CreateStudent', student);
  }

  deleteStudent(id:number){
    return this.http.delete(this.API_URL+`DeleteStudent/${id}`);
  }
}
