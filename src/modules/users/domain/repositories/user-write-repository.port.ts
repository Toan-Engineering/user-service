import { UserEntity } from '@/modules/users/domain';

export abstract class UserWriteRepositoryPort {
	abstract createUser({ user }: { user: UserEntity }): Promise<UserEntity>;
	abstract findUser({
		id,
		username,
		email,
		phoneNumber,
	}: {
		id?: string;
		username?: string;
		email?: string;
		phoneNumber?: string;
	}): Promise<UserEntity | null>;
}
