import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../../services/student-service';
import { StudentRouteName } from '../student-route';
import { Student } from '../../../models/student';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-students',
  imports: [RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
students: Student[] = [];
  protected readonly routesName = StudentRouteName;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
     this.studentService.getStudents().subscribe((students) => {
      this.students = students;
    });
  }


}
