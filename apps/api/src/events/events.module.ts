import { Module } from '@nestjs/common';
import { EventEmitter2, EventEmitterModule } from '@nestjs/event-emitter';
import { DomainEventsService } from './events.service';

@Module({
  imports: [EventEmitterModule.forRoot()],
  providers: [DomainEventsService, EventEmitter2],
  exports: [DomainEventsService]
})
export class EventsModule {}
