import { Component } from '@angular/core';
import { DepartmentService } from '../../../services/department-service';
import { Router, RouterLink } from '@angular/router';
import { DepartmentRouteName } from '../department-route';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-department',
  imports: [RouterLink,FormsModule],
  templateUrl: './add-department.html',
  styleUrl: './add-department.css',
})
export class AddDepartment {
    protected readonly routeName = DepartmentRouteName;
  id: string = '';
  name: string = '';
  location: string = '';
  constructor(private departmentService: DepartmentService, private router: Router) {}
  addDepartment() {
    this.departmentService.addDepartment({
      id: Number(this.id),
      name: this.name,
      location: this.location,
    }).subscribe(() => {

    this.id = '';
    this.name = '';
    this.location = '';
    this.router.navigate([DepartmentRouteName.DEPARTMENTS]);
    });
  }
}
