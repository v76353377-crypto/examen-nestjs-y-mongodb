import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateCategoriaDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'la descripcion no puede tener mas de 200 caracteres' })
  descripcion?: string;
}