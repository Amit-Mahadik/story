import { Module } from '@nestjs/common';
import { AuditService } from './audit.service';
import { PrismaService } from '../common/prisma.service';
import { EventsModule } from '../events/events.module';

@Module({
  imports: [EventsModule],
  providers: [AuditService, PrismaService],
  exports: [AuditService]
})
export class AuditModule {}
