import { UserEntity } from '../../domain';

export abstract class UserReadRepositoryPort {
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
