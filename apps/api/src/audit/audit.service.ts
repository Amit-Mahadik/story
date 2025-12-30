import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { DomainEventsService } from '../events/events.service';
import { DomainEventTypes } from '@printops/shared';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService, private events: DomainEventsService) {}

  async write(actorId: string, action: string, entity: string, entityId: string, payload: Record<string, unknown>) {
    const log = await this.prisma.auditLog.create({
      data: { actorId, action, entity, entityId, payload }
    });

    this.events.emit({
      eventType: DomainEventTypes.AuditLogWritten,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: entity, id: entityId },
      correlationId: null,
      data: { action, payload, auditLogId: log.id }
    });

    return log;
  }
}
