import { Body, Controller, Get, Post } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

import { SwaggerSuccessResponseBodyDto } from '@/libs';
import {
	CreateUserCommand,
	CreateUserRequestDto,
	ListUsersQuery,
	UserResponseDto,
} from '@/modules/users/application';

@ApiTags('Users')
@Controller({
	path: 'users',
	version: '1',
})
export class UsersController {
	constructor(
		private readonly commandBus: CommandBus,
		private readonly queryBus: QueryBus,
	) {}

	@Get()
	async listUsers(): Promise<string> {
		return this.queryBus.execute(new ListUsersQuery());
	}

	@Post()
	@ApiResponse({
		status: 201,
		description: 'The user has been successfully created.',
		type: SwaggerSuccessResponseBodyDto(UserResponseDto),
	})
	async createUser(
		@Body() createUserRequestDto: CreateUserRequestDto,
	): Promise<UserResponseDto> {
		return this.commandBus.execute(new CreateUserCommand(createUserRequestDto));
	}
}
