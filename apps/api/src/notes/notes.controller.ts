import { Body, Controller, Get, Query, Req, Post, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { JwtAuthGuard } from '../rbac/jwt-auth.guard';
import { NotesService } from './notes.service';

class CreateNoteDto {
  @IsString()
  entity!: string;

  @IsString()
  entityId!: string;

  @IsString()
  content!: string;
}

@Controller('notes')
@UseGuards(JwtAuthGuard)
export class NotesController {
  constructor(private notes: NotesService) {}

  @Get()
  list(@Query('entity') entity: string, @Query('entityId') entityId: string) {
    return this.notes.list(entity, entityId);
  }

  @Post()
  create(@Req() req: { user: { userId: string } }, @Body() body: CreateNoteDto) {
    return this.notes.create(req.user.userId, body);
  }
}
