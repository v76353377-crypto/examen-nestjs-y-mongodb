import {
  IsString,IsNumber,IsInt,Min,IsMongoId,IsOptional,IsBoolean,IsNotEmpty
} from 'class-validator'

export class CreateProductoDto {

  @IsString()
  @IsNotEmpty({ message: 'el nombre es obligatorio' })
 declare nombre: string

  @IsNumber()
  @Min(0.01, { message: 'el precio debe ser mayor a cero' })
  declare precio: number

  @IsInt()
  @Min(0, { message: 'el stock no puede ser negativo' })
  declare stock: number

  @IsMongoId()
  declare categoria: string

  @IsOptional()
  @IsBoolean()
  activo?: boolean

}