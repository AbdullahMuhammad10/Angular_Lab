import { Component } from '@angular/core';
import { StudentRouteName } from '../student-route';
import { StudentService } from '../../../services/student-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-details',
  imports: [RouterLink],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css',
})
export class StudentDetails {
  protected readonly routeName = StudentRouteName;
  id: string = '';
  name: string = '';
  age: string = '';
  constructor(private studentService: StudentService, private router: Router,    private route: ActivatedRoute,
) {}
 ngOnInit(): void {
    const studentId = Number(this.route.snapshot.paramMap.get('id'));
    if (studentId) {
       this.studentService.findStudentById(studentId).subscribe((student) => {
        this.id = student.id.toString();
        this.name = student.name;
        this.age = student.age.toString();
      });
    }
  }
}
