import { Component, OnInit } from '@angular/core';
import { DepartmentRouteName } from '../department-route';
import { DepartmentService } from '../../../services/department-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-department-details',
  imports: [RouterLink],
  templateUrl: './department-details.html',
  styleUrl: './department-details.css',
})
export class DepartmentDetails implements OnInit {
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
}
