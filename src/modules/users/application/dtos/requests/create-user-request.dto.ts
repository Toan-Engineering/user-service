import { ApiProperty } from '@nestjs/swagger';

import {
	IsDate,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsPhoneNumber,
	IsString,
} from 'class-validator';

import { UserGender } from '@/modules/users/domain';

export class CreateUserRequestDto {
	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The username of the user',
		example: 'admin',
	})
	@IsOptional()
	@IsString()
	username?: string;

	@ApiProperty({
		type: String,
		format: 'email',
		nullable: true,
		description: 'The email address of the user',
		example: 'admin@gmail.com',
	})
	@IsOptional()
	@IsString()
	@IsEmail()
	email?: string;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The phone number of the user',
		example: '+84901234567',
	})
	@IsOptional()
	@IsString()
	@IsPhoneNumber()
	phoneNumber?: string;

	@ApiProperty({
		type: String,
		description: 'The first name of the user',
		example: 'Van Toan',
	})
	@IsNotEmpty()
	@IsString()
	firstName: string;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The last name of the user',
		example: 'Ngo',
	})
	@IsOptional()
	@IsString()
	lastName?: string;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The description of the user',
		example: 'Software Developer',
	})
	@IsOptional()
	@IsString()
	description?: string;

	@ApiProperty({
		enum: UserGender,
		enumName: 'UserGender',
		nullable: true,
		description: 'The gender of the user',
		example: UserGender.MALE,
	})
	@IsOptional()
	@IsString()
	@IsEnum(UserGender)
	gender?: UserGender;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The residential address of the user',
		example: 'Da Nang, Vietnam',
	})
	@IsOptional()
	@IsString()
	address?: string;

	@ApiProperty({
		type: Date,
		nullable: true,
		description: 'The date of birth of the user',
		example: '2000-05-20',
	})
	@IsOptional()
	@IsDate()
	dateOfBirth?: Date;
}
