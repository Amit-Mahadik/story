import { Module } from '@nestjs/common';
import { EstimationService } from './estimation.service';
import { EstimationController } from './estimation.controller';
import { PrismaService } from '../common/prisma.service';
import { AuditModule } from '../audit/audit.module';
import { EventsModule } from '../events/events.module';
import { WorkflowModule } from '../workflow/workflow.module';
import { RulesModule } from '../rules/rules.module';
import { RbacModule } from '../rbac/rbac.module';
import { PermissionsGuard } from '../rbac/permissions.guard';

@Module({
  imports: [AuditModule, EventsModule, WorkflowModule, RulesModule, RbacModule],
  providers: [EstimationService, PrismaService, PermissionsGuard],
  controllers: [EstimationController]
})
export class EstimationModule {}
