import { UserGender } from '../enums';

export interface CreateUserProps {
	email?: string;
	phoneNumber?: string;
	username?: string;
	firstName: string;
	lastName?: string;
	description?: string;
	gender?: UserGender;
	address?: string;
	dateOfBirth?: Date;
}
