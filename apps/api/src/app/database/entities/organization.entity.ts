import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Organization as IOrganization } from '@achallenge/data';

@Entity()
export class Organization implements IOrganization {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    parentId?: string;

    @ManyToOne(() => Organization, (org) => org.children, { nullable: true })
    parent?: Organization;

    @OneToMany(() => Organization, (org) => org.parent)
    children?: Organization[];
}
