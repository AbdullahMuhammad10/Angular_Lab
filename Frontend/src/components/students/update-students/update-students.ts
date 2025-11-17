import { Component } from '@angular/core';
import { StudentRouteName } from '../student-route';
import { StudentService } from '../../../services/student-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-students',
  imports: [FormsModule, RouterLink],
  templateUrl: './update-students.html',
  styleUrl: './update-students.css',
})
export class UpdateStudents {
   protected readonly routeName = StudentRouteName;
  id: string = '';
  name: string = '';
  age: string = '';
  constructor(private studentService: StudentService, private router: Router,    private route: ActivatedRoute,
) {}
 ngOnInit(): void {
    const studentId = Number(this.route.snapshot.paramMap.get('id'));
    if (studentId) {
      const student = this.studentService.findStudentById(studentId).
      subscribe((student) => {

        this.id = student.id.toString();
        this.name = student.name;
        this.age = student.age.toString();

      });

    }
  }
  updateStudent() {
    this.studentService.updateStudent({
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
