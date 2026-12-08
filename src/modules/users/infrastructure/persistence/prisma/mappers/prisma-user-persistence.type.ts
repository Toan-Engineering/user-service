import { FieldInputTypes, Models } from '@/libs/database/prisma/contract';

export type PrismaUserOutput = Models.public_User;

export type PrismaUserInput = Partial<FieldInputTypes['public']['User']> &
	Pick<FieldInputTypes['public']['User'], 'firstName'>;
