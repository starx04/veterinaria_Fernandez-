import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MascotasService } from './mascotas.service';
import { MascotasController } from './mascotas.controller';
import { Mascota } from './mascotas.entity';
import { Especie } from '../especies/especies.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mascota, Especie])],
  controllers: [MascotasController],
  providers: [MascotasService],
})
export class MascotasModule {}