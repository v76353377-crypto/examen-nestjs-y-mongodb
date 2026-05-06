import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Categoria, CategoriaDocument } from './categorias.schema';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Producto } from '../productos/producto.schema';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectModel(Categoria.name)
    private categoriaModel: Model<CategoriaDocument>,

    @InjectModel(Producto.name)
    private productoModel: Model<any>,
  ) {}

  async crear(dto: CreateCategoriaDto) {
    const existe = await this.categoriaModel.findOne({ nombre: dto.nombre })
    if (existe) throw new ConflictException(`ya existe la categoria "${dto.nombre}"`)

    return new this.categoriaModel(dto).save()
  }

  async listar() {
    return this.categoriaModel.find()
  }

  async buscarPorId(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('el id no es valido')

    const cat = await this.categoriaModel.findById(id)
    if (!cat) throw new NotFoundException(`categoria ${id} no encontrada`)

    return cat
  }

  async actualizar(id: string, dto: UpdateCategoriaDto) {
    await this.buscarPorId(id)
    return this.categoriaModel.findByIdAndUpdate(id, dto, { new: true })
  }

  async eliminar(id: string) {
    await this.buscarPorId(id)

    const tieneProductos = await this.productoModel.countDocuments({ categoria: id })
    if (tieneProductos > 0) throw new ConflictException('la categoria tiene productos, no se puede eliminar')

    await this.categoriaModel.findByIdAndDelete(id)
  }
}