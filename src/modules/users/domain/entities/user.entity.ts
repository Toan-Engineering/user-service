import { IEvent } from '@nestjs/cqrs';

import { UserGender, UserStatus } from '../enums';
import { UserCreatedEvent } from '../events';

import { CreateUserProps } from './user.type';

export class UserEntity {
	private domainEvents: IEvent[] = [];

	constructor(
		readonly id: string | null,
		readonly email: string | null,
		readonly phoneNumber: string | null,
		readonly username: string | null,
		readonly firstName: string,
		readonly lastName: string | null,
		readonly description: string | null,
		readonly gender: UserGender | null,
		readonly address: string | null,
		readonly dateOfBirth: Date | null,
		readonly status: UserStatus,
		readonly createdAt: Date | null,
		readonly updatedAt: Date | null,
		readonly deletedAt: Date | null,
	) {}

	public static createUser(createUserProps: CreateUserProps): UserEntity {
		const user = new UserEntity(
			null,
			createUserProps.email || null,
			createUserProps.phoneNumber || null,
			createUserProps.username || null,
			createUserProps.firstName,
			createUserProps.lastName || null,
			createUserProps.description || null,
			createUserProps.gender || null,
			createUserProps.address || null,
			createUserProps.dateOfBirth || null,
			UserStatus.ACTIVE,
			null,
			null,
			null,
		);

		user.domainEvents.push(
			new UserCreatedEvent(
				user.id!,
				user.email,
				`${user.firstName} ${user.lastName}`,
				new Date(),
			),
		);
		return user;
	}

	public pullDomainEvents(): IEvent[] {
		const events = [...this.domainEvents];
		this.domainEvents = [];
		return events;
	}
}
