import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v4 as uuid } from 'uuid';
import { DomainEvent } from '@printops/shared';

@Injectable()
export class DomainEventsService {
  constructor(private emitter: EventEmitter2) {}

  emit(event: Omit<DomainEvent, 'eventId' | 'occurredAt'>) {
    const fullEvent: DomainEvent = {
      ...event,
      eventId: uuid(),
      occurredAt: new Date().toISOString()
    };
    this.emitter.emit(fullEvent.eventType, fullEvent);
    return fullEvent;
  }
}
