import { Routes } from '@angular/router';
import { Departments } from './departments/departments';
import { DepartmentDetails } from './department-details/department-details';
import { DeleteDepartment } from './delete-department/delete-department';
import { UpdateDepartmet } from './update-departmet/update-departmet';
import { AddDepartment } from './add-department/add-department';
export class DepartmentRouteName {
  public static readonly DEPARTMENTS = 'departments';
  public static readonly ADD_DEPARTMENT = 'add-department';
  public static readonly UPDATE_DEPARTMENT = 'update-department';
  public static readonly DELETE_DEPARTMENT = 'delete-department';
  public static readonly DEPARTMENT_DETAILS = 'department-details';
}

export const departmentRoutes: Routes = [
  {
    path: '',
    component: Departments,
  },
  {
    path: DepartmentRouteName.ADD_DEPARTMENT,
    component: AddDepartment,
  },
  {
    path: DepartmentRouteName.UPDATE_DEPARTMENT + '/:id',
    component: UpdateDepartmet,
  },
  {
    path: DepartmentRouteName.DELETE_DEPARTMENT + '/:id',
    component: DeleteDepartment,
  },
  {
    path: DepartmentRouteName.DEPARTMENT_DETAILS + '/:id',
    component: DepartmentDetails,
  }
];
