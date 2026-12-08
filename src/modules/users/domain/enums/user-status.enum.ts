export const UserStatus = {
	ACTIVE: 'active',
	INACTIVE: 'inactive',
	BANNED: 'banned',
} as const;

export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
