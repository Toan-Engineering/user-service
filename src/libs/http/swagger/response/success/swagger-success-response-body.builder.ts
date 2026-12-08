import { ApiProperty, ApiPropertyOptional, ApiSchema } from '@nestjs/swagger';

import type {
	SwaggerSuccessResponseBodyClass,
	SwaggerSuccessResponseBodyModelClass,
} from './swagger-success-response-body.types';

import { PaginationResponseBodyDto } from '@/libs';

type BuilderOptions<
	TIsArray extends boolean = boolean,
	THasPagination extends boolean = boolean,
> = Readonly<{
	isArray: TIsArray;
	pagination: THasPagination;
	schemaName?: string;
}>;

function buildSchemaName(modelName: string, options: BuilderOptions): string {
	if (options.schemaName) {
		return options.schemaName;
	}

	return [
		'SwaggerSuccessResponseOf',
		modelName,
		options.isArray ? 'List' : 'Single',
		options.pagination ? 'Paginated' : '',
	].join('');
}

export function buildSwaggerSuccessResponseBodyDto<
	TModel extends SwaggerSuccessResponseBodyModelClass,
	TIsArray extends boolean,
	THasPagination extends boolean,
>(
	model: TModel,
	options: BuilderOptions<TIsArray, THasPagination>,
): SwaggerSuccessResponseBodyClass<TModel, TIsArray, THasPagination> {
	const schemaName = buildSchemaName(model.name, options);

	class BaseSuccessResponseBodyDto {
		@ApiProperty({
			type: Boolean,
			example: true,
		})
		success = true as const;

		@ApiProperty({
			type: () => model,
			isArray: options.isArray,
		})
		data!: TIsArray extends true ? Array<InstanceType<TModel>> : InstanceType<TModel>;
	}

	if (options.pagination) {
		@ApiSchema({ name: schemaName })
		class PaginatedSuccessResponseBodyDto extends BaseSuccessResponseBodyDto {
			@ApiPropertyOptional({
				type: () => PaginationResponseBodyDto,
				required: false,
			})
			pagination?: PaginationResponseBodyDto;
		}

		return PaginatedSuccessResponseBodyDto as unknown as SwaggerSuccessResponseBodyClass<
			TModel,
			TIsArray,
			THasPagination
		>;
	}

	@ApiSchema({ name: schemaName })
	class SwaggerSuccessResponseBodyDto extends BaseSuccessResponseBodyDto {}

	return SwaggerSuccessResponseBodyDto as unknown as SwaggerSuccessResponseBodyClass<
		TModel,
		TIsArray,
		THasPagination
	>;
}
