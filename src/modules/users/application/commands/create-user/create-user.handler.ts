import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';

import { UserMapper, UserResponseDto } from '../..';

import { CreateUserCommand } from './create-user.command';

import { UserEntity, UserWriteRepositoryPort } from '@/modules/users/domain';

@CommandHandler(CreateUserCommand)
export class CreateUserCommandHandler implements ICommandHandler<CreateUserCommand> {
	constructor(
		private readonly eventBus: EventBus,
		private readonly userWriteRepositoryPort: UserWriteRepositoryPort,
	) {}

	async execute(command: CreateUserCommand): Promise<UserResponseDto> {
		const { createUserRequestDto } = command;
		const userExists = await this.userWriteRepositoryPort.findUser({
			username: createUserRequestDto.username,
			email: createUserRequestDto.email,
			phoneNumber: createUserRequestDto.phoneNumber,
		});

		if (userExists) {
			throw new Error('User already exists');
		}

		try {
			const user = UserEntity.createUser({
				email: createUserRequestDto.email,
				phoneNumber: createUserRequestDto.phoneNumber,
				username: createUserRequestDto.username,
				firstName: createUserRequestDto.firstName,
				lastName: createUserRequestDto.lastName,
				description: createUserRequestDto.description,
				gender: createUserRequestDto.gender,
				address: createUserRequestDto.address,
				dateOfBirth: createUserRequestDto.dateOfBirth,
			});
			const userEntity = await this.userWriteRepositoryPort.createUser({
				user: user,
			});
			this.eventBus.publishAll(userEntity.pullDomainEvents());

			return UserMapper.toResponse({ userEntity: userEntity });
			// return {
			// 	data: UserMapper.toResponse({ userEntity }),
			// };
		} catch (error) {
			throw new Error('Failed to create user entity', {
				cause: error,
			});
		}
	}
}
