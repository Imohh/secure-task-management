import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { Organization, User, Task } from './app/database/entities';
import { UserRole, TaskStatus, TaskCategory } from '@achallenge/data';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const orgRepo = app.get('OrganizationRepository'); // This might not work as expected with default naming
    // Better use the repository directly if possible or get the data source
    const { DataSource } = await import('typeorm');
    const dataSource = app.get(DataSource);

    const orgRepository = dataSource.getRepository(Organization);
    const userRepository = dataSource.getRepository(User);
    const taskRepository = dataSource.getRepository(Task);

    // Clear existing data
    await taskRepository.delete({});
    await userRepository.delete({});
    await orgRepository.delete({});

    // Create Organizations
    const parentOrg = await orgRepository.save({ name: 'Corp HQ' });
    const childOrg = await orgRepository.save({ name: 'Marketing Dept', parentId: parentOrg.id });

    // Create Users
    const owner = await userRepository.save({
        email: 'owner@example.com',
        firstName: 'John',
        lastName: 'Owner',
        role: UserRole.OWNER,
        organizationId: parentOrg.id,
        password: 'password', // In real app, hash this
    });

    const admin = await userRepository.save({
        email: 'admin@example.com',
        firstName: 'Jane',
        lastName: 'Admin',
        role: UserRole.ADMIN,
        organizationId: childOrg.id,
        password: 'password',
    });

    const viewer = await userRepository.save({
        email: 'viewer@example.com',
        firstName: 'Bob',
        lastName: 'Viewer',
        role: UserRole.VIEWER,
        organizationId: childOrg.id,
        password: 'password',
    });

    // Create Tasks
    await taskRepository.save([
        {
            title: 'Global Strategy',
            description: 'Review global strategy',
            status: TaskStatus.IN_PROGRESS,
            category: TaskCategory.WORK,
            userId: owner.id,
            organizationId: parentOrg.id,
            order: 1,
        },
        {
            title: 'Quarterly Report',
            description: 'Prepare quarterly report',
            status: TaskStatus.TODO,
            category: TaskCategory.WORK,
            userId: admin.id,
            organizationId: childOrg.id,
            order: 1,
        },
        {
            title: 'Office Move',
            description: 'Discuss office move',
            status: TaskStatus.TODO,
            category: TaskCategory.PERSONAL,
            userId: viewer.id,
            organizationId: childOrg.id,
            order: 2,
        },
    ]);

    console.log('Seed complete!');
    await app.close();
}

bootstrap();
