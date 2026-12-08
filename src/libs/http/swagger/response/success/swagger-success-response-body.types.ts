import type { Type } from '@nestjs/common';

import { PaginationResponseBodyDto } from '@/libs';

export type SwaggerSuccessResponseBodyModelClass<T = unknown> = Type<T>;

export type SwaggerSuccessResponseBodyOptions = Readonly<{
	schemaName?: string;
}>;

export type SwaggerSuccessResponseBodyClass<
	TModel extends SwaggerSuccessResponseBodyModelClass,
	TIsArray extends boolean,
	THasPagination extends boolean,
> = Type<
	{
		success: true;
		data: TIsArray extends true ? Array<InstanceType<TModel>> : InstanceType<TModel>;
	} & (THasPagination extends true
		? { pagination?: PaginationResponseBodyDto }
		: object)
>;
