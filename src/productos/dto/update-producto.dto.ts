import {
  IsString, IsNumber, IsInt, Min,
  IsMongoId, IsOptional, IsBoolean
} from 'class-validator'

export class UpdateProductoDto {

  @IsOptional()
  @IsString()
  declare nombre: string

  @IsOptional()
  @IsNumber()
  @Min(0.01)
  declare precio: number

  @IsOptional()
  @IsInt()
  @Min(0)
  declare stock: number

  @IsOptional()
  @IsMongoId()
  declare categoria: string

  @IsOptional()
  @IsBoolean()
  declare activo: boolean

}