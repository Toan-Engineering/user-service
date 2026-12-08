import { buildSwaggerSuccessResponseBodyDto } from './swagger-success-response-body.builder';

import type {
	SwaggerSuccessResponseBodyClass,
	SwaggerSuccessResponseBodyModelClass,
	SwaggerSuccessResponseBodyOptions,
} from './swagger-success-response-body.types';

export function SwaggerSuccessResponseBodyDto<
	TModel extends SwaggerSuccessResponseBodyModelClass,
>(
	model: TModel,
	options: SwaggerSuccessResponseBodyOptions = {},
): SwaggerSuccessResponseBodyClass<TModel, false, false> {
	return buildSwaggerSuccessResponseBodyDto<TModel, false, false>(model, {
		isArray: false,
		pagination: false,
		schemaName: options.schemaName,
	});
}

export function SwaggerListSuccessResponseBodyDto<
	TModel extends SwaggerSuccessResponseBodyModelClass,
>(
	model: TModel,
	options: SwaggerSuccessResponseBodyOptions = {},
): SwaggerSuccessResponseBodyClass<TModel, true, false> {
	return buildSwaggerSuccessResponseBodyDto<TModel, true, false>(model, {
		isArray: true,
		pagination: false,
		schemaName: options.schemaName,
	});
}

export function SwaggerPaginatedSuccessResponseBodyDto<
	TModel extends SwaggerSuccessResponseBodyModelClass,
>(
	model: TModel,
	options: SwaggerSuccessResponseBodyOptions = {},
): SwaggerSuccessResponseBodyClass<TModel, true, true> {
	return buildSwaggerSuccessResponseBodyDto<TModel, true, true>(model, {
		isArray: true,
		pagination: true,
		schemaName: options.schemaName,
	});
}
