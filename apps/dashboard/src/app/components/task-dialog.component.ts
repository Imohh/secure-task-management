import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task, CreateTaskDto, UpdateTaskDto, TaskStatus, TaskCategory } from '@achallenge/data';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
    selector: 'app-task-dialog',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
    templateUrl: './task-dialog.component.html',
    styleUrl: './task-dialog.component.css',
})
export class TaskDialogComponent {
    @Input() task?: Task;
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<CreateTaskDto | UpdateTaskDto>();

    fb = inject(FormBuilder);
    readonly X = X;

    taskForm: FormGroup;
    TaskStatus = TaskStatus;
    TaskCategory = TaskCategory;

    constructor() {
        this.taskForm = this.fb.group({
            title: ['', [Validators.required]],
            description: [''],
            status: [TaskStatus.TODO],
            category: [TaskCategory.WORK],
        });
    }

    ngOnInit() {
        if (this.task) {
            this.taskForm.patchValue(this.task);
        }
    }

    onSave() {
        if (this.taskForm.valid) {
            this.save.emit(this.taskForm.value);
        }
    }
}
