import {
  Controller, Get, Post, Patch,
  Delete, Param, Body, HttpCode, HttpStatus
} from '@nestjs/common'
import { CategoriasService } from './categorias.service'
import { CreateCategoriaDto } from './dto/create-categoria.dto'
import { UpdateCategoriaDto } from './dto/update-categoria.dto'

@Controller('categorias')
export class CategoriasController {

  constructor(private categoriasService: CategoriasService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  crear(@Body() dto: CreateCategoriaDto) {
    return this.categoriasService.crear(dto)
  }

  @Get()
  listar() {
    return this.categoriasService.listar()
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.categoriasService.buscarPorId(id)
  }

  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() dto: UpdateCategoriaDto) {
    return this.categoriasService.actualizar(id, dto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(@Param('id') id: string) {
    return this.categoriasService.eliminar(id)
  }

}