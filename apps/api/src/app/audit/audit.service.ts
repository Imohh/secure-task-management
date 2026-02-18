import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../database/entities';

@Injectable()
export class AuditService {
    constructor(
        @InjectRepository(AuditLog)
        private auditRepository: Repository<AuditLog>,
    ) { }

    async log(userId: string, action: string, resource: string, resourceId?: string, details?: string) {
        const log = this.auditRepository.create({
            userId,
            action,
            resource,
            resourceId,
            details,
        });
        console.log(`[AUDIT] User ${userId} performed ${action} on ${resource} (${resourceId || 'N/A'}) - ${details || ''}`);
        return this.auditRepository.save(log);
    }

    async findAll() {
        return this.auditRepository.find({
            relations: ['user'],
            order: { timestamp: 'DESC' },
        });
    }
}
