import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { CategoriasModule } from './categorias/categorias.module';
import { ProductosModule } from './productos/productos.module';

@Module({
  imports: [
   ConfigModule.forRoot({ isGlobal: true }),

   MongooseModule.forRoot(process.env.MONGO_URI as string),

    
    CategoriasModule,
    ProductosModule,
  ],
})
export class AppModule {}
