import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, User } from '../database/entities';
import { CreateTaskDto, UpdateTaskDto, UserRole, Task as ITask } from '@achallenge/data';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class TasksService {
    constructor(
        @InjectRepository(Task)
        private taskRepository: Repository<Task>,
        private auditService: AuditService,
    ) { }

    async create(createTaskDto: CreateTaskDto, user: User): Promise<Task> {
        const task = this.taskRepository.create({
            ...createTaskDto,
            userId: user.id,
            organizationId: user.organizationId,
        });
        const savedTask = await this.taskRepository.save(task);
        await this.auditService.log(user.id, 'CREATE', 'TASK', savedTask.id, `Created task: ${savedTask.title}`);
        return savedTask;
    }

    async findAll(user: User): Promise<Task[]> {
        // Scoped to organization
        return this.taskRepository.find({
            where: { organizationId: user.organizationId },
            order: { order: 'ASC', createdAt: 'DESC' },
        });
    }

    async findOne(id: string, user: User): Promise<Task> {
        const task = await this.taskRepository.findOne({ where: { id } });
        if (!task) {
            throw new NotFoundException(`Task with ID ${id} not found`);
        }

        // Role-based access: All can see tasks in their organization
        if (task.organizationId !== user.organizationId) {
            throw new ForbiddenException('You do not have access to this task');
        }

        return task;
    }

    async update(id: string, updateTaskDto: UpdateTaskDto, user: User): Promise<Task> {
        const task = await this.findOne(id, user);

        // Edit check: Owner/Admin can edit any in org
        // Viewer can only edit their own tasks (if we want that) 
        // Usually Viewer is read-only, according to requirement "Edit task (if permitted)"
        if (user.role === UserRole.VIEWER && task.userId !== user.id) {
            throw new ForbiddenException('Viewers can only edit their own tasks');
        }

        Object.assign(task, updateTaskDto);
        const updatedTask = await this.taskRepository.save(task);
        await this.auditService.log(user.id, 'UPDATE', 'TASK', updatedTask.id, `Updated task: ${updatedTask.title}`);
        return updatedTask;
    }

    async remove(id: string, user: User): Promise<void> {
        const task = await this.findOne(id, user);

        // Permission check for delete
        if (user.role === UserRole.VIEWER) {
            throw new ForbiddenException('Viewers cannot delete tasks');
        }

        await this.taskRepository.remove(task);
        await this.auditService.log(user.id, 'DELETE', 'TASK', id, `Deleted task: ${task.title}`);
    }
}
