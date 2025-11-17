import { Login } from './../components/login/login';
import { Home } from './../components/core/home/home';
import { StudentRouteName, studentRoutes } from './../components/students/student-route';
import { Routes } from '@angular/router';
import { DepartmentRouteName } from '../components/department/department-route';
import { NotFound } from '../components/core/not-found/not-found';
import { About } from '../components/core/about/about';
import { ContactUs } from '../components/core/contact-us/contact-us';

export class RouteName {
  public static readonly HOME = 'home';
  public static readonly ABOUT = 'about';
  public static readonly CONTACT_US = 'contact-us';
  public static readonly NOT_FOUND = 'not-found';
  public static readonly DEPARTMENTS = 'departments';
    public static readonly STUDENTS = 'students';
    public static readonly LOGIN = 'login';

}
export const routes: Routes = [
  {
    path: RouteName.DEPARTMENTS,
    loadChildren: () =>
      import('../components/department/department-route').then((m) => m.departmentRoutes),
  },
  {
    path: RouteName.STUDENTS,
    loadChildren: () => import('../components/students/student-route').then((m) => m.studentRoutes),
  },

  {
    path: '',
    redirectTo: RouteName.HOME,
    pathMatch: 'full',
  },
  {
    path: RouteName.HOME,
    component: Home,
  },
  {
    path: RouteName.ABOUT,
    component: About,
  },
  {
    path: RouteName.LOGIN,
    component: Login,
  },
  {
    path: RouteName.CONTACT_US,
    component: ContactUs,
  },
  {
    path: '**',
    component: NotFound,
  },
];
