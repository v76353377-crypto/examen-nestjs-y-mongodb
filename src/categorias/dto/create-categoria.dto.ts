import { IsString, IsOptional, MaxLength, IsNotEmpty } from 'class-validator';
export class CreateCategoriaDto {

  
  @IsNotEmpty({ message: 'el nombre es obligatorio' })
  @IsString()
   declare nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'la descripcion no puede tener mas de 200 caracteres' })
  descripcion?: string  
}