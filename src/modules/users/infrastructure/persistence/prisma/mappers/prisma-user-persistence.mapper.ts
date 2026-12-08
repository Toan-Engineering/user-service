import { PrismaUserInput, PrismaUserOutput } from './prisma-user-persistence.type';

import { UserEntity } from '@/modules/users/domain';

export class PrismaUserPresistenceMapper {
	public static toEntity({ user }: { user: PrismaUserOutput }): UserEntity {
		return new UserEntity(
			user.id,
			user.email,
			user.phoneNumber,
			user.username,
			user.firstName,
			user.lastName,
			user.description,
			user.gender,
			user.address,
			user.dateOfBirth,
			user.status,
			user.createdAt,
			user.updatedAt,
			user.deletedAt,
		);
	}

	public static toEntityArray(users: PrismaUserOutput[]): UserEntity[] {
		return users.map((user) => this.toEntity({ user: user }));
	}

	public static toPersistence(user: UserEntity): PrismaUserInput {
		return {
			email: user.email || undefined,
			phoneNumber: user.phoneNumber || undefined,
			username: user.username || undefined,
			firstName: user.firstName || '',
			lastName: user.lastName || undefined,
			description: user.description || undefined,
			gender: user.gender || undefined,
			address: user.address || undefined,
			dateOfBirth: user.dateOfBirth || undefined,
			status: user.status || undefined,
		};
	}
}
