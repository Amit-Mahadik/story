import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RbacModule } from './rbac/rbac.module';
import { AuditModule } from './audit/audit.module';
import { WorkflowModule } from './workflow/workflow.module';
import { MastersModule } from './masters/masters.module';
import { SalesModule } from './sales/sales.module';
import { EstimationModule } from './estimation/estimation.module';
import { NotesModule } from './notes/notes.module';
import { ScaffoldModule } from './scaffold/scaffold.module';
import { PrismaService } from './common/prisma.service';
import { EventsModule } from './events/events.module';
import { RulesModule } from './rules/rules.module';

@Module({
  imports: [
    AuthModule,
    UsersModule,
    RbacModule,
    AuditModule,
    WorkflowModule,
    MastersModule,
    SalesModule,
    EstimationModule,
    NotesModule,
    ScaffoldModule,
    EventsModule,
    RulesModule
  ],
  providers: [PrismaService]
})
export class AppModule {}
