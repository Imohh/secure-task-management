import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User as IUser, UserRole } from '@achallenge/data';
import { Organization } from './organization.entity';

@Entity()
export class User implements IUser {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column({ select: false })
    password?: string;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column({
        type: 'text',
        enum: UserRole,
        default: UserRole.VIEWER,
    })
    role: UserRole;

    @Column()
    organizationId: string;

    @ManyToOne(() => Organization)
    organization: Organization;
}
