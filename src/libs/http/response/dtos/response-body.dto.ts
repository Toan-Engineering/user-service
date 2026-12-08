import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

import { PaginationResponseBodyDto } from './pagination-response-body.dto';

export class ResponseBodyDto<T> {
	@ApiProperty({
		required: true,
		nullable: false,
		type: Boolean,
	})
	@IsNotEmpty()
	@IsBoolean()
	success?: boolean;

	@ApiPropertyOptional({
		required: false,
		nullable: true,
		type: Object,
	})
	@IsOptional()
	data?: T;

	@ApiProperty({
		required: false,
		nullable: true,
		type: String,
	})
	@IsOptional()
	@IsString()
	message?: string;

	@ApiPropertyOptional({
		required: false,
		nullable: true,
		type: String,
	})
	@IsOptional()
	@IsString()
	error?: string;

	@ApiPropertyOptional({
		required: false,
		nullable: true,
		type: PaginationResponseBodyDto,
	})
	@IsOptional()
	pagination?: PaginationResponseBodyDto;

	@ApiPropertyOptional({
		required: false,
		nullable: true,
		type: Object,
		additionalProperties: {
			oneOf: [
				{ type: 'string' },
				{ type: 'number' },
				{ type: 'boolean' },
				{ type: 'object' },
			],
		},
	})
	cookie?: Record<string, string | number | boolean | object>;
}
