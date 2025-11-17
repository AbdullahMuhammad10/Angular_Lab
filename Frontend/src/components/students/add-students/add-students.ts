import { Router, RouterLink } from '@angular/router';
import { StudentRouteName } from '../student-route';
import { Component } from '@angular/core';
import { StudentService } from '../../../services/student-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-students',
  imports: [RouterLink,FormsModule],
  templateUrl: './add-students.html',
  styleUrl: './add-students.css',
})
export class AddStudents {
  protected readonly routeName = StudentRouteName;
  id: string = '';
  name: string = '';
  age: string = '';
  constructor(private studentService: StudentService, private router: Router) {}
  addStudent() {
    this.studentService.addStudent({
      id: Number(this.id),
      name: this.name,
      age: Number(this.age),
    }).subscribe(() => {

    this.id = '';
    this.name = '';
    this.age = '';
    this.router.navigate([StudentRouteName.STUDENTS]);
    });
  }
}
