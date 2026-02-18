import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Task as ITask, TaskStatus, TaskCategory } from '@achallenge/data';
import { User } from './user.entity';
import { Organization } from './organization.entity';

@Entity()
export class Task implements ITask {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ nullable: true })
    description?: string;

    @Column({
        type: 'text',
        enum: TaskStatus,
        default: TaskStatus.TODO,
    })
    status: TaskStatus;

    @Column({
        type: 'text',
        enum: TaskCategory,
        default: TaskCategory.WORK,
    })
    category: TaskCategory;

    @Column({ default: 0 })
    order: number;

    @Column()
    userId: string;

    @ManyToOne(() => User)
    user: User;

    @Column()
    organizationId: string;

    @ManyToOne(() => Organization)
    organization: Organization;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
