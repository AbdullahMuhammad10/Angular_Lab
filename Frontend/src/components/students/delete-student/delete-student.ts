import { Component, OnDestroy, OnInit } from '@angular/core';
import { StudentService } from '../../../services/student-service';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentRouteName } from '../student-route';

@Component({
  selector: 'app-delete-student',
  imports: [],
  templateUrl: './delete-student.html',
  styleUrl: './delete-student.css',
})
export class DeleteStudent implements OnInit, OnDestroy {
  studentId!: number;
  studentName: string = '';

  constructor(
    private studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  ngOnDestroy(): void {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.studentId = id;
    this.studentService.findStudentById(id).forEach((student) => (this.studentName = student.name));
  }

  delete() {
    this.studentService.removeStudent(this.studentId).subscribe({
      complete: () => {
        this.router.navigate([StudentRouteName.STUDENTS]);
      },
    });
  }

  cancel() {
    this.router.navigate([StudentRouteName.STUDENTS]);
  }
}
