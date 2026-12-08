import { ApiProperty } from '@nestjs/swagger';

import { IsNotEmpty, IsNumber, Min } from 'class-validator';

export class PaginationResponseBodyDto {
	@ApiProperty({
		required: true,
		type: Number,
		nullable: false,
		example: 100,
		minimum: 0,
	})
	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	totalItems!: number;

	@ApiProperty({
		type: Number,
		example: 20,
		minimum: 1,
	})
	@IsNotEmpty()
	@IsNumber()
	@Min(1)
	itemsPerPage!: number;

	@ApiProperty({
		type: Number,
		example: 1,
		minimum: 1,
	})
	@IsNotEmpty()
	@IsNumber()
	@Min(1)
	currentPage!: number;

	@ApiProperty({
		type: Number,
		example: 1,
		minimum: 0,
	})
	@IsNotEmpty()
	@IsNumber()
	@Min(0)
	totalPages!: number;

	constructor({
		totalItems,
		itemsPerPage,
		currentPage,
	}: {
		totalItems: number;
		itemsPerPage: number;
		currentPage: number;
	}) {
		this.totalItems = totalItems;
		this.itemsPerPage = itemsPerPage;
		this.currentPage = currentPage;
		this.totalPages = itemsPerPage > 0 ? Math.ceil(totalItems / itemsPerPage) : 0;
	}
}
