import { Department } from '../../../models/department';
import { DepartmentRouteName } from '../department-route';
import { DepartmentService } from './../../../services/department-service';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-departments',
  imports: [RouterLink],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments implements OnInit {
  protected readonly routesName = DepartmentRouteName;
  departments:Department[]=[];
  constructor(private departmentService: DepartmentService )
  {

  }
  ngOnInit(): void {
   this.departmentService.getDepartments().subscribe((departments)=> {
      this.departments=departments;
    });
  }


}
