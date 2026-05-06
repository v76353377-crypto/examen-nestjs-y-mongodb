import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  crear(@Body() dto: CreateProductoDto) {
    return this.productosService.crear(dto);
  }

  @Get()
  listar(
    // @Query lee los parámetros de la URL: ?incluirInactivos=true&categoria=abc
    @Query('incluirInactivos') incluirInactivos: string,
    @Query('categoria') categoriaId: string,
  ) {
    // El query param llega como string "true", lo convertimos a booleano
    const mostrarTodos = incluirInactivos === 'true';
    return this.productosService.listar(mostrarTodos, categoriaId);
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.productosService.buscarPorId(id);
  }
  @Patch(':id/desactivar')
  desactivar(@Param('id') id: string) {
    return this.productosService.desactivar(id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() dto: UpdateProductoDto) {
    return this.productosService.actualizar(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminar(@Param('id') id: string) {
    return this.productosService.eliminar(id);
  }
}
