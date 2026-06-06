import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Especie } from '../especies/especies.entity';

@Entity('mascotas')
export class Mascota {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Especie, (especie) => especie.mascotas, { eager: true, onDelete: 'RESTRICT' })
  especie?: Especie;

  @Column()
  nombre?: string;

  @Column({ unique: true })
  chip?: string;

  @Column('decimal', { precision: 10, scale: 2 })
  peso?: number;

  @Column('integer', { default: 0 })
  edad?: number;

  @Column({ default: false })
  vacunada?: boolean;

  @CreateDateColumn()
  creado_en?: Date;
}