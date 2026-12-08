import { PrismaUserPresistenceMapper } from '../mappers';

import { db } from '@/libs/database/prisma/db';
import { UserEntity, UserWriteRepositoryPort } from '@/modules/users/domain';

export class PrismaUserWriteRepository implements UserWriteRepositoryPort {
	constructor() {}

	async createUser({ user }: { user: UserEntity }): Promise<UserEntity> {
		const data = PrismaUserPresistenceMapper.toPersistence(user);
		const createdUser = await db.orm.public.User.create(data);
		const userEntity = PrismaUserPresistenceMapper.toEntity({ user: createdUser });
		return userEntity;
	}

	async findUser({
		id,
		username,
		email,
		phoneNumber,
	}: {
		id?: string;
		username?: string;
		email?: string;
		phoneNumber?: string;
	}): Promise<UserEntity | null> {
		const user = await db.orm.public.User.first({
			id: id,
			username: username,
			email: email,
			phoneNumber: phoneNumber,
		});
		if (!user) {
			return null;
		}
		return PrismaUserPresistenceMapper.toEntity({ user: user });
	}
}
