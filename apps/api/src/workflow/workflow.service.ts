import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { DomainEventsService } from '../events/events.service';
import { DomainEventTypes } from '@printops/shared';
import { ApprovalStatus } from '@prisma/client';

@Injectable()
export class WorkflowService {
  constructor(private prisma: PrismaService, private events: DomainEventsService) {}

  async submit(entity: string, entityId: string, actorId: string, policyId: string) {
    const policy = await this.prisma.approvalPolicy.findUnique({ where: { id: policyId } });
    if (!policy) {
      throw new Error('Approval policy not found');
    }
    const task = await this.prisma.approvalTask.create({
      data: {
        entity,
        entityId,
        status: ApprovalStatus.SUBMITTED,
        policyId,
        assigneeRole: (policy.thresholds as { roleForApproval: string }).roleForApproval
      }
    });

    await this.prisma.workflowTransition.create({
      data: {
        entity,
        entityId,
        from: ApprovalStatus.DRAFT,
        to: ApprovalStatus.SUBMITTED,
        actorId
      }
    });

    this.events.emit({
      eventType: DomainEventTypes.ApprovalTaskCreated,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: entity, id: entityId },
      correlationId: null,
      data: { taskId: task.id }
    });

    return task;
  }

  async approve(entity: string, entityId: string, actorId: string) {
    await this.prisma.approvalTask.updateMany({
      where: { entity, entityId, status: ApprovalStatus.SUBMITTED },
      data: { status: ApprovalStatus.APPROVED }
    });

    await this.prisma.workflowTransition.create({
      data: {
        entity,
        entityId,
        from: ApprovalStatus.SUBMITTED,
        to: ApprovalStatus.APPROVED,
        actorId
      }
    });
  }

  async reject(entity: string, entityId: string, actorId: string) {
    await this.prisma.approvalTask.updateMany({
      where: { entity, entityId, status: ApprovalStatus.SUBMITTED },
      data: { status: ApprovalStatus.REJECTED }
    });

    await this.prisma.workflowTransition.create({
      data: {
        entity,
        entityId,
        from: ApprovalStatus.SUBMITTED,
        to: ApprovalStatus.REJECTED,
        actorId
      }
    });
  }
}
