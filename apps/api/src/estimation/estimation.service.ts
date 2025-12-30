import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AuditService } from '../audit/audit.service';
import { DomainEventsService } from '../events/events.service';
import { DomainEventTypes, CostingRule } from '@printops/shared';
import { WorkflowService } from '../workflow/workflow.service';
import { RulesService } from '../rules/rules.service';

@Injectable()
export class EstimationService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
    private events: DomainEventsService,
    private workflow: WorkflowService,
    private rules: RulesService
  ) {}

  async listEstimates(page: number, pageSize: number) {
    return this.prisma.estimate.findMany({
      include: { enquiry: true },
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createFromEnquiry(actorId: string, enquiryId: string) {
    const enquiry = await this.prisma.enquiry.findUnique({
      where: { id: enquiryId },
      include: { items: { include: { variants: true } } }
    });
    if (!enquiry) {
      throw new NotFoundException('Enquiry not found');
    }

    const estimate = await this.prisma.estimate.create({
      data: {
        number: `EST-${Date.now()}`,
        enquiryId
      }
    });

    await this.audit.write(actorId, 'CREATE', 'Estimate', estimate.id, { enquiryId });

    const calculation = await this.autoCalculate(actorId, estimate.id, enquiry);

    return { estimate, calculation };
  }

  async autoCalculate(actorId: string, estimateId: string, enquiryOverride?: any) {
    const estimate = await this.prisma.estimate.findUnique({
      where: { id: estimateId },
      include: { enquiry: { include: { items: { include: { variants: true } } } } }
    });
    if (!estimate) {
      throw new NotFoundException('Estimate not found');
    }

    const enquiry = enquiryOverride ?? estimate.enquiry;
    const qty = enquiry.items.reduce((sum: number, item: any) => {
      return sum + item.variants.reduce((vSum: number, variant: any) => vSum + variant.quantity, 0);
    }, 0);

    const material = await this.prisma.material.findFirst();
    const process = await this.prisma.process.findFirst();
    const profile = await this.prisma.costingProfile.findFirst({
      where: { status: 'ACTIVE' },
      include: { rules: true }
    });

    if (!profile || !material || !process) {
      throw new Error('Missing profile or masters');
    }

    const rules: CostingRule[] = profile.rules.map((rule) => rule.ruleJson as CostingRule);
    const context = {
      qty,
      materialRate: material.rate,
      processRate: process.rate,
      subtotal: 0
    };

    const results = this.rules.evaluateRules(rules, context);
    const subtotal = (results.materialCost || 0) + (results.pressCost || 0) + (results.freightCost || 0);
    const total = subtotal + (results.marginAmount || 0);

    const updated = await this.prisma.estimate.update({
      where: { id: estimate.id },
      data: { totalCost: total }
    });

    await this.prisma.estimateRevision.create({
      data: {
        estimateId: estimate.id,
        version: estimate.revision,
        data: { results, total },
        selected: true
      }
    });

    this.events.emit({
      eventType: DomainEventTypes.EstimateAutoCalculated,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Estimate', id: estimate.id, number: estimate.number },
      correlationId: null,
      data: { total }
    });

    return { updated, results, total };
  }

  async applyOverride(actorId: string, estimateId: string, overrides: Record<string, number>, reason: string) {
    const estimate = await this.prisma.estimate.update({
      where: { id: estimateId },
      data: {
        overrides: { overrides, reason, actorId, at: new Date().toISOString() }
      }
    });

    await this.audit.write(actorId, 'OVERRIDE', 'Estimate', estimateId, { overrides, reason });

    this.events.emit({
      eventType: DomainEventTypes.EstimateOverrideApplied,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Estimate', id: estimate.id, number: estimate.number },
      correlationId: null,
      data: { overrides, reason }
    });

    return estimate;
  }

  async submit(actorId: string, estimateId: string) {
    const estimate = await this.prisma.estimate.update({
      where: { id: estimateId },
      data: { status: 'SUBMITTED' }
    });
    await this.workflow.submit('Estimate', estimateId, actorId, 'default-policy');

    this.events.emit({
      eventType: DomainEventTypes.EstimateSubmittedForApproval,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Estimate', id: estimate.id, number: estimate.number },
      correlationId: null,
      data: {}
    });

    return estimate;
  }

  async approve(actorId: string, estimateId: string) {
    const estimate = await this.prisma.estimate.update({
      where: { id: estimateId },
      data: { status: 'APPROVED' }
    });
    await this.workflow.approve('Estimate', estimateId, actorId);

    this.events.emit({
      eventType: DomainEventTypes.EstimateApproved,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Estimate', id: estimate.id, number: estimate.number },
      correlationId: null,
      data: {}
    });

    return estimate;
  }

  async reject(actorId: string, estimateId: string, reason: string) {
    const estimate = await this.prisma.estimate.update({
      where: { id: estimateId },
      data: { status: 'REJECTED' }
    });
    await this.workflow.reject('Estimate', estimateId, actorId);

    this.events.emit({
      eventType: DomainEventTypes.EstimateRejected,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Estimate', id: estimate.id, number: estimate.number },
      correlationId: null,
      data: { reason }
    });

    return estimate;
  }
}
