import { Module } from '@nestjs/common';
import { WorkflowService } from './workflow.service';
import { PrismaService } from '../common/prisma.service';
import { EventsModule } from '../events/events.module';

@Module({
  imports: [EventsModule],
  providers: [WorkflowService, PrismaService],
  exports: [WorkflowService]
})
export class WorkflowModule {}
