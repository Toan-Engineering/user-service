import { IEvent } from '@nestjs/cqrs';

export class UserCreatedEvent implements IEvent {
	constructor(
		public readonly userId: string,
		public readonly email: string | null,
		public readonly fullName: string,
		public readonly occurredAt: Date = new Date(),
	) {}
}
