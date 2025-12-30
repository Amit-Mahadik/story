import { Module } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { RbacService } from './rbac.service';

@Module({
  providers: [RbacService, PrismaService],
  exports: [RbacService]
})
export class RbacModule {}
