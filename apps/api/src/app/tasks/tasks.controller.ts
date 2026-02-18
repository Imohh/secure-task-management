import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto, User as IUser } from '@achallenge/data';
import { JwtAuthGuard, RolesGuard, PermissionsGuard } from '../auth/guards';
import { Roles, Permissions } from '@achallenge/auth';
import { Permission } from '@achallenge/auth';

@Controller('tasks')
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    @Permissions(Permission.CREATE_TASK)
    create(@Body() createTaskDto: CreateTaskDto, @Req() req: any) {
        return this.tasksService.create(createTaskDto, req.user);
    }

    @Get()
    @Permissions(Permission.READ_TASK)
    findAll(@Req() req: any) {
        return this.tasksService.findAll(req.user);
    }

    @Get(':id')
    @Permissions(Permission.READ_TASK)
    findOne(@Param('id') id: string, @Req() req: any) {
        return this.tasksService.findOne(id, req.user);
    }

    @Put(':id')
    @Permissions(Permission.UPDATE_TASK)
    update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto, @Req() req: any) {
        return this.tasksService.update(id, updateTaskDto, req.user);
    }

    @Delete(':id')
    @Permissions(Permission.DELETE_TASK)
    remove(@Param('id') id: string, @Req() req: any) {
        return this.tasksService.remove(id, req.user);
    }
}
