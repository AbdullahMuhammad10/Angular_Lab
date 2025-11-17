import { Component, OnInit } from '@angular/core';
import { DepartmentRouteName } from '../department-route';
import { DepartmentService } from '../../../services/department-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-departmet',
  imports: [RouterLink, FormsModule],
  templateUrl: './update-departmet.html',
  styleUrl: './update-departmet.css',
})
export class UpdateDepartmet implements OnInit {
  protected readonly routeName = DepartmentRouteName;
  id: string = '';
  name: string = '';
  location: string = '';
  constructor(
    private departmentService: DepartmentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    const deptId = Number(this.route.snapshot.paramMap.get('id'));
    if (deptId) {
      this.departmentService.findDepartmentById(deptId).subscribe((dept) => {
        this.id = dept.id.toString();
        this.name = dept.name;
        this.location = dept.location;
      });
    }
  }
  updateDepartment() {
    this.departmentService.updateDepartment({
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
