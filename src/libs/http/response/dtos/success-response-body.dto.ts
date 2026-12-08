import { ApiProperty } from '@nestjs/swagger';

import { IsNotEmpty, IsOptional } from 'class-validator';

import { ResponseBodyDto } from './response-body.dto';

export class SuccessResponseBodyDto<T> extends ResponseBodyDto<T> {
	@ApiProperty({
		required: true,
		nullable: false,
		type: Boolean,
	})
	@IsOptional()
	success?: boolean = true;

	@ApiProperty({
		required: true,
		nullable: false,
		type: Object,
	})
	@IsNotEmpty()
	declare data: T;
}
