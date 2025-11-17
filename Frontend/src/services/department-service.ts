import { Injectable } from '@angular/core';
import { Department } from '../models/department';
import { environment } from '../environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})export class DepartmentService {
  private apiUrl = `${environment.apiUrl}/Departments`;

  constructor(private http: HttpClient) {}

  public getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl);
  }

  public addDepartment(department: Department): Observable<Department> {
    // The API might assign the ID, so we expect the created department back
    return this.http.post<Department>(this.apiUrl, department);
  }

  public removeDepartment(departmentId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${departmentId}`);
  }

  public updateDepartment(updatedDepartment: Department): Observable<void> {
    // The API uses the ID in the URL for PUT requests
    return this.http.put<void>(`${this.apiUrl}/${updatedDepartment.id}`, updatedDepartment);
  }

  public findDepartmentById(departmentId: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/${departmentId}`);
  }
}
