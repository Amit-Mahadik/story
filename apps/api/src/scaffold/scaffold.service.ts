import { Injectable } from '@nestjs/common';

@Injectable()
export class ScaffoldService {
  getModuleStatus(name: string) {
    return {
      module: name,
      status: 'TODO',
      message: 'Scaffolded module - implementation pending.'
    };
  }
}
