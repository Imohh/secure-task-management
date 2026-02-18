import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Task, CreateTaskDto, UpdateTaskDto } from '@achallenge/data';

@Injectable({
    providedIn: 'root',
})
export class TaskService {
    private readonly apiUrl = 'http://localhost:3000/api/tasks';

    tasks = signal<Task[]>([]);
    isLoading = signal<boolean>(false);

    constructor(private http: HttpClient) { }

    loadTasks() {
        this.isLoading.set(true);
        return this.http.get<Task[]>(this.apiUrl).pipe(
            tap((tasks) => {
                this.tasks.set(tasks);
                this.isLoading.set(false);
            })
        );
    }

    createTask(dto: CreateTaskDto) {
        return this.http.post<Task>(this.apiUrl, dto).pipe(
            tap((newTask) => {
                this.tasks.update((prev) => [newTask, ...prev]);
            })
        );
    }

    updateTask(id: string, dto: UpdateTaskDto) {
        return this.http.put<Task>(`${this.apiUrl}/${id}`, dto).pipe(
            tap((updatedTask) => {
                this.tasks.update((prev) =>
                    prev.map((t) => (t.id === id ? updatedTask : t))
                );
            })
        );
    }

    deleteTask(id: string) {
        return this.http.delete(`${this.apiUrl}/${id}`).pipe(
            tap(() => {
                this.tasks.update((prev) => prev.filter((t) => t.id !== id));
            })
        );
    }
}
