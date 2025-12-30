import { Module } from '@nestjs/common';
import { SalesService } from './sales.service';
import { SalesController } from './sales.controller';
import { PrismaService } from '../common/prisma.service';
import { AuditModule } from '../audit/audit.module';
import { EventsModule } from '../events/events.module';
import { WorkflowModule } from '../workflow/workflow.module';

@Module({
  imports: [AuditModule, EventsModule, WorkflowModule],
  providers: [SalesService, PrismaService],
  controllers: [SalesController],
  exports: [SalesService]
})
export class SalesModule {}
