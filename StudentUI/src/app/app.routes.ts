import { Routes } from '@angular/router';
import { StudentListComponent } from './students/student-list/student-list.component';
import { AddStudentComponent } from './students/add-student/add-student.component';

export const routes: Routes = [
    {path:'add', component: AddStudentComponent},
    {path:'list', component: StudentListComponent}
];
