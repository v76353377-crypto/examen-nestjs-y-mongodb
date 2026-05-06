import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ProductoDocument = HydratedDocument<Producto>

@Schema({ timestamps: true })
export class Producto {

  @Prop({ required: true, unique: true, trim: true })
  declare nombre: string;

 
  @Prop({ required: true, min: 0.01 })
  declare precio: number;

  @Prop({ required: true, min: 0, validate: Number.isInteger })
  declare stock: number;

  @Prop({ type: Types.ObjectId, ref: 'Categoria', required: true })
  declare categoria: Types.ObjectId

@Prop({ default: true })
  declare activo: boolean;
}

export const ProductoSchema = SchemaFactory.createForClass(Producto)