import { ApiProperty } from '@nestjs/swagger';

import {
	IsDate,
	IsEmail,
	IsEnum,
	IsNotEmpty,
	IsOptional,
	IsPhoneNumber,
	IsString,
	IsUUID,
} from 'class-validator';

import { UserGender, UserStatus } from '@/modules/users/domain';

export class UserResponseDto {
	@ApiProperty({
		type: String,
		format: 'uuid',
		nullable: false,
		description: 'The unique identifier of the user (UUIDv7)',
		example: '0190f7a0-7c00-7abc-8def-1234567890ab',
	})
	@IsNotEmpty()
	@IsUUID('7')
	readonly id: string;

	@ApiProperty({
		type: String,
		format: 'email',
		nullable: true,
		description: 'The email address of the user',
		example: 'admin@gmail.com',
	})
	@IsOptional()
	@IsEmail()
	readonly email: string | null;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The phone number of the user',
		example: '+84901234567',
	})
	@IsOptional()
	@IsPhoneNumber()
	readonly phoneNumber: string | null;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The username of the user',
		example: 'admin',
	})
	@IsOptional()
	@IsEmail()
	readonly username: string | null;

	@ApiProperty({
		type: String,
		description: 'The first name of the user',
		example: 'Van Toan',
	})
	@IsNotEmpty()
	@IsString()
	readonly firstName: string;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The last name of the user',
		example: 'Ngo',
	})
	@IsOptional()
	@IsString()
	readonly lastName: string | null;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The description of the user',
		example: 'Software Developer',
	})
	@IsOptional()
	@IsString()
	readonly description: string | null;

	@ApiProperty({
		enum: UserGender,
		enumName: 'UserGender',
		nullable: true,
		description: 'The gender of the user',
		example: UserGender.MALE,
	})
	@IsOptional()
	@IsEnum(UserGender)
	readonly gender: UserGender | null;

	@ApiProperty({
		type: String,
		nullable: true,
		description: 'The residential address of the user',
		example: 'Da Nang, Vietnam',
	})
	@IsOptional()
	@IsString()
	readonly address: string | null;

	@ApiProperty({
		type: Date,
		nullable: true,
		description: 'The date of birth of the user',
		example: '2000-05-20',
	})
	@IsOptional()
	@IsDate()
	readonly dateOfBirth: string | null;

	@ApiProperty({
		enum: UserStatus,
		enumName: 'UserStatus',
		description: 'The current status of the user',
		example: UserStatus.ACTIVE,
	})
	@IsNotEmpty()
	@IsEnum(UserStatus)
	readonly status: UserStatus;

	@ApiProperty({
		type: Date,
		description: 'The date and time when the user was created',
		example: '2026-11-25T08:30:00.000Z',
	})
	@IsNotEmpty()
	@IsDate()
	readonly createdAt: string;

	@ApiProperty({
		type: Date,
		description: 'The date and time when the user was last updated',
		example: '2026-11-25T09:30:00.000Z',
	})
	@IsNotEmpty()
	@IsDate()
	readonly updatedAt: string;

	@ApiProperty({
		type: Date,
		nullable: true,
		description: 'The date and time when the user was deleted',
		example: null,
	})
	@IsOptional()
	@IsDate()
	readonly deletedAt: string | null;
}
