import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService, private audit: AuditService) {}

  list(entity: string, entityId: string) {
    return this.prisma.note.findMany({ where: { entity, entityId } });
  }

  async create(actorId: string, data: { entity: string; entityId: string; content: string }) {
    const note = await this.prisma.note.create({
      data: { ...data, createdBy: actorId }
    });
    await this.audit.write(actorId, 'CREATE', 'Note', note.id, data);
    return note;
  }
}
