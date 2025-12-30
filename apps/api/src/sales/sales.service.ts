import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AuditService } from '../audit/audit.service';
import { DomainEventsService } from '../events/events.service';
import { DomainEventTypes } from '@printops/shared';

@Injectable()
export class SalesService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
    private events: DomainEventsService
  ) {}

  listEnquiries(page: number, pageSize: number) {
    return this.prisma.enquiry.findMany({
      include: { items: { include: { variants: true } }, customer: true },
      skip: (page - 1) * pageSize,
      take: pageSize
    });
  }

  async createEnquiry(actorId: string, data: { customerId: string; items: Array<{ name: string; variants: Array<{ quantity: number; specs: Record<string, unknown> }> }> }) {
    const enquiry = await this.prisma.enquiry.create({
      data: {
        number: `ENQ-${Date.now()}`,
        customerId: data.customerId,
        items: {
          create: data.items.map((item) => ({
            name: item.name,
            variants: {
              create: item.variants.map((variant) => ({
                quantity: variant.quantity,
                specs: variant.specs
              }))
            }
          }))
        }
      },
      include: { items: { include: { variants: true } } }
    });

    await this.audit.write(actorId, 'CREATE', 'Enquiry', enquiry.id, data);

    this.events.emit({
      eventType: DomainEventTypes.EnquiryCreated,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Enquiry', id: enquiry.id, number: enquiry.number },
      correlationId: null,
      data: { enquiryId: enquiry.id }
    });

    return enquiry;
  }

  async requestEstimate(actorId: string, enquiryId: string) {
    const enquiry = await this.prisma.enquiry.update({
      where: { id: enquiryId },
      data: { status: 'SUBMITTED' }
    });

    await this.audit.write(actorId, 'REQUEST_ESTIMATE', 'Enquiry', enquiryId, {});

    this.events.emit({
      eventType: DomainEventTypes.EstimateRequested,
      orgId: null,
      actor: { userId: actorId, role: null },
      entity: { type: 'Enquiry', id: enquiryId, number: enquiry.number },
      correlationId: null,
      data: {}
    });

    return enquiry;
  }
}
