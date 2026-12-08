import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

import { UsersCommandHandlers, UsersQueryHandlers } from './application';
import { UserWriteRepositoryPort } from './domain';
import { PrismaUserWriteRepository } from './infrastructure';
import { UserHttpControllers } from './presentation';

@Module({
	imports: [CqrsModule],
	controllers: [...UserHttpControllers],
	providers: [
		...UsersCommandHandlers,
		...UsersQueryHandlers,
		{
			provide: UserWriteRepositoryPort,
			useClass: PrismaUserWriteRepository,
		},
	],
	exports: [],
})
export class UsersModule {}
