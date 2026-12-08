import { UserEntity } from '../../domain';
import { UserResponseDto } from '../dtos';

export class UserMapper {
	public static toResponse({
		userEntity,
	}: {
		userEntity: UserEntity;
	}): UserResponseDto {
		return {
			id: userEntity.id!,
			email: userEntity.email,
			phoneNumber: userEntity.phoneNumber,
			username: userEntity.username,
			firstName: userEntity.firstName,
			lastName: userEntity.lastName,
			description: userEntity.description,
			gender: userEntity.gender,
			address: userEntity.address,
			dateOfBirth: userEntity.dateOfBirth?.toISOString() || null,
			status: userEntity.status,
			createdAt: userEntity.createdAt?.toISOString() || '',
			updatedAt: userEntity.updatedAt?.toISOString() || '',
			deletedAt: userEntity.deletedAt?.toISOString() || null,
		};
	}
}
