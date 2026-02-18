import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from 'typeorm';
import { AuditLog as IAuditLog } from '@achallenge/data';
import { User } from './user.entity';

@Entity()
export class AuditLog implements IAuditLog {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    userId: string;

    @ManyToOne(() => User)
    user: User;

    @Column()
    action: string;

    @Column()
    resource: string;

    @Column({ nullable: true })
    resourceId?: string;

    @CreateDateColumn()
    timestamp: Date;

    @Column({ type: 'text', nullable: true })
    details?: string;
}
