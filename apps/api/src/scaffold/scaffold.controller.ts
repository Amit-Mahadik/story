import { Controller, Get, Param } from '@nestjs/common';
import { ScaffoldService } from './scaffold.service';

@Controller('scaffold')
export class ScaffoldController {
  constructor(private service: ScaffoldService) {}

  @Get(':module')
  getStatus(@Param('module') module: string) {
    return this.service.getModuleStatus(module);
  }
}
