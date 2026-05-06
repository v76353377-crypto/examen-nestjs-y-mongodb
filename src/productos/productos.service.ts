import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { isValidObjectId, Model } from 'mongoose'
import { Producto, ProductoDocument } from './producto.schema'
import { Categoria, CategoriaDocument } from '../categorias/categorias.schema'
import { CreateProductoDto } from './dto/create-producto.dto'
import { UpdateProductoDto } from './dto/update-producto.dto'

@Injectable()
export class ProductosService {
  constructor(
    @InjectModel(Producto.name) private productoModel: Model<ProductoDocument>,
    @InjectModel(Categoria.name) private categoriaModel: Model<CategoriaDocument>
  ) {}

  async crear(dto: CreateProductoDto) {
    if (!await this.categoriaModel.findById(dto.categoria)) throw new NotFoundException('categoria no existe')
    if (await this.productoModel.findOne({ nombre: dto.nombre })) throw new ConflictException('producto ya existe')
    return new this.productoModel(dto).save()
  }

  async listar(inactivos: boolean, catId?: string) {
    const f: any = inactivos ? {} : { activo: true }
    if (catId) f.categoria = catId
    return this.productoModel.find(f).populate('categoria')
  }

  async buscarPorId(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('id no valido')
    const p = await this.productoModel.findById(id).populate('categoria')
    if (!p) throw new NotFoundException('producto no encontrado')
    return p
  }

  async actualizar(id: string, dto: UpdateProductoDto) {
    await this.buscarPorId(id)
    if (dto.categoria && !await this.categoriaModel.findById(dto.categoria)) throw new NotFoundException('categoria no existe')
    return this.productoModel.findByIdAndUpdate(id, dto, { new: true }).populate('categoria')
  }

  async desactivar(id: string) {
    await this.buscarPorId(id)
    return this.productoModel.findByIdAndUpdate(id, { activo: false }, { new: true })
  }

  async eliminar(id: string) {
    await this.buscarPorId(id)
    await this.productoModel.findByIdAndDelete(id)
  }
}