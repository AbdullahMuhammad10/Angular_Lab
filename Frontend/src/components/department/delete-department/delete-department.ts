import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../../../services/department-service';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentRouteName } from '../department-route';

@Component({
  selector: 'app-delete-department',
  imports: [],
  templateUrl: './delete-department.html',
  styleUrl: './delete-department.css',
})
export class DeleteDepartment implements OnInit {
  departmentId!: number;
  departmentName: string = '';

  constructor(
    private departmentService: DepartmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.departmentId = id;
    this.departmentService.findDepartmentById(id).forEach((dept) => {
      this.departmentName = dept.name;
    });
  }

  confirmDelete() {
    if (confirm(`Are you sure you want to delete "${this.departmentName}"?`)) {
      this.departmentService.removeDepartment(this.departmentId).subscribe({
        complete: () => {
          this.router.navigate([DepartmentRouteName.DEPARTMENTS]);
        },
      });
      this.router.navigate([DepartmentRouteName.DEPARTMENTS]);
    }
  }

  cancel() {
    this.router.navigate([DepartmentRouteName.DEPARTMENTS]);
  }
}
