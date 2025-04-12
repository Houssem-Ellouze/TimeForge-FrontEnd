import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
import { Task } from '../models/task.model';
@Injectable({
  providedIn: 'root'
})
export class TaskService {
 private apiUrl = 'http://localhost:8400/timeforge/projects';
 
   constructor(private http: HttpClient) {}
   private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

 
<<<<<<< Updated upstream
   getAllTasks(): Observable<Task[]> {
     return this.http.get<Task[]>(`${this.apiUrl}/getAllTasks`);
   }
 
   getTaskById(id: string): Observable<Task> {
     return this.http.get<Task>(`${this.apiUrl}/getTaskById/${id}`);
   }
 
   private httpOptions = {
     headers: new HttpHeaders({ 'Content-Type': 'application/json' })
   };
=======
getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}`); // Change /getAllTasks en /tasks
  }
  
  getTaskById(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`); // Change /getTaskById/${id} en /${id}
  }

>>>>>>> Stashed changes
 
   createTask(task: Task): Observable<Task> {
     return this.http.post<Task>(`${this.apiUrl}/create`, task);
   }
 
<<<<<<< Updated upstream
   updateTask(id: string | undefined, task: Task): Observable<Task> {
     return this.http.put<Task>(`${this.apiUrl}/update/${id}`, task);
=======
   updateTask(task: Task): Observable<Task> {
     return this.http.put<Task>(`${this.apiUrl}/modify-task`, task, this.httpOptions);
>>>>>>> Stashed changes
   }
 
   deleteTask(id: string | undefined): Observable<void> {
     return this.http.delete<void>(`${this.apiUrl}/${id}`);
   }
   getTasksByColumnId(columnId: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/column/${columnId}`);
  }
}
