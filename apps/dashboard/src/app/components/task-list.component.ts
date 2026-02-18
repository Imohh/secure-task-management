import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../services/task.service';
import { LucideAngularModule, Plus, Search, Filter, MoreVertical, Trash2, Edit2, CheckCircle2, Circle } from 'lucide-angular';
import { TaskStatus, TaskCategory, Task, CreateTaskDto, UpdateTaskDto } from '@achallenge/data';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskDialogComponent } from './task-dialog.component';

@Component({
    selector: 'app-task-list',
    standalone: true,
    imports: [CommonModule, LucideAngularModule, DragDropModule, TaskDialogComponent],
    templateUrl: './task-list.component.html',
    styleUrl: './task-list.component.css',
})
export class TaskListComponent implements OnInit {
    taskService = inject(TaskService);

    readonly Plus = Plus;
    readonly Search = Search;
    readonly Filter = Filter;
    readonly MoreVertical = MoreVertical;
    readonly Trash2 = Trash2;
    readonly Edit2 = Edit2;
    readonly CheckCircle2 = CheckCircle2;
    readonly Circle = Circle;

    TaskStatus = TaskStatus;
    TaskCategory = TaskCategory;

    todoTasks: Task[] = [];
    inProgressTasks: Task[] = [];
    doneTasks: Task[] = [];

    showDialog = signal<boolean>(false);
    selectedTask = signal<Task | undefined>(undefined);

    ngOnInit() {
        this.loadTasks();
    }

    loadTasks() {
        this.taskService.loadTasks().subscribe((tasks) => {
            this.distributeTasks(tasks);
        });
    }

    distributeTasks(tasks: Task[]) {
        this.todoTasks = tasks.filter((t) => t.status === TaskStatus.TODO);
        this.inProgressTasks = tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS);
        this.doneTasks = tasks.filter((t) => t.status === TaskStatus.DONE);
    }

    onAddTask() {
        this.selectedTask.set(undefined);
        this.showDialog.set(true);
    }

    onEditTask(task: Task) {
        this.selectedTask.set(task);
        this.showDialog.set(true);
    }

    onSaveTask(data: any) {
        if (this.selectedTask()) {
            this.taskService.updateTask(this.selectedTask()!.id, data as UpdateTaskDto).subscribe(() => {
                this.showDialog.set(false);
                this.loadTasks();
            });
        } else {
            this.taskService.createTask(data as CreateTaskDto).subscribe(() => {
                this.showDialog.set(false);
                this.loadTasks();
            });
        }
    }

    drop(event: CdkDragDrop<Task[]>) {
        if (event.previousContainer === event.container) {
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            transferArrayItem(
                event.previousContainer.data,
                event.container.data,
                event.previousIndex,
                event.currentIndex
            );

            const task = event.container.data[event.currentIndex];
            const newStatus = this.getStatusFromContainerId(event.container.id);

            this.taskService.updateTask(task.id, { status: newStatus }).subscribe();
        }
    }

    private getStatusFromContainerId(id: string): TaskStatus {
        if (id === 'todoList') return TaskStatus.TODO;
        if (id === 'inProgressList') return TaskStatus.IN_PROGRESS;
        return TaskStatus.DONE;
    }

    onDelete(id: string) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
        }
    }
}
