import { Logger } from '@nestjs/common';
import { EventsHandler, IEventHandler } from '@nestjs/cqrs';

import { UserCreatedEvent } from './user-created.event';

@EventsHandler(UserCreatedEvent)
export class UserCreatedEventHandler implements IEventHandler<UserCreatedEvent> {
	private readonly logger = new Logger(UserCreatedEventHandler.name);

	handle(event: UserCreatedEvent): void {
		this.logger.log(`[UserCreatedEvent] id=${event.userId} | email=${event.email}`);
	}
}
