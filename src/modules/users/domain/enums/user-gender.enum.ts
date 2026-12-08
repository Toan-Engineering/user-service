export const UserGender = {
	MALE: 'male',
	FEMALE: 'female',
	OTHER: 'other',
} as const;

export type UserGender = (typeof UserGender)[keyof typeof UserGender];
