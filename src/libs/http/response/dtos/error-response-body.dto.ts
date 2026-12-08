import { ApiProperty } from '@nestjs/swagger';

import { IsOptional } from 'class-validator';

import { ResponseBodyDto } from './response-body.dto';

export class ErrorResponseBodyDto extends ResponseBodyDto<unknown> {
	@ApiProperty({
		required: true,
		nullable: false,
		type: Boolean,
	})
	@IsOptional()
	success?: boolean = false;
}
