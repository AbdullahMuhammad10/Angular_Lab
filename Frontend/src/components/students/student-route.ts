import { Routes } from '@angular/router';
import { Students } from './students/students';
import { AddStudents } from './add-students/add-students';
import { UpdateStudents } from './update-students/update-students';
import { DeleteStudent } from './delete-student/delete-student';
import { StudentDetails } from './student-details/student-details';
export class StudentRouteName {
  public static readonly ADD_STUDENT = 'add-student';
  public static readonly UPDATE_STUDENT = 'update-student';
  public static readonly DELETE_STUDENT = 'delete-student';
  public static readonly STUDENT_DETAILS = 'student-details';
  public static readonly STUDENTS = 'students';
}
export const studentRoutes: Routes = [
  {
    path: '',
    component: Students,
  },
  {
    path: StudentRouteName.ADD_STUDENT,
    component: AddStudents,
  },
  {
    path: StudentRouteName.UPDATE_STUDENT + '/:id',
    component: UpdateStudents,
  },
  {
    path: StudentRouteName.DELETE_STUDENT + '/:id',
    component: DeleteStudent,
  },
  {
    path: StudentRouteName.STUDENT_DETAILS + '/:id',
    component: StudentDetails,
  },
];
