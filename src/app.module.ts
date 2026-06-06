import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EspeciesModule } from './especies/especies.module';
import { MascotasModule } from './mascotas/mascotas.module';
import { VetModule } from './vet/vet.module';

@Module({
  imports: [EspeciesModule, MascotasModule, VetModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
