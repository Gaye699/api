import { ApiProperty } from '@nestjs/swagger';
import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

export enum PizzaFlavor {
  MARGHERITA = 'margherita',
  PEPPERONI = 'pepperoni',
  VEGETARIENNE = 'vegetarienne',
  QUATRE_FROMAGES = 'quatre_fromages',
  NAPOLITAINE = 'napolitaine',
}

@Entity()
export class Pizza {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column({ length: 100 })
  @Index({ unique: true })
  name: string;

  @ApiProperty()
  @Column({
    type: 'enum',
    enum: PizzaFlavor,
    default: PizzaFlavor.MARGHERITA,
  })
  flavor: PizzaFlavor;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  created: Date;

  @Column({ default:false })
  speciality: boolean;

  @ApiProperty()
  @Column()
  price: number;

  @ApiProperty()
  @Column({ nullable: true })
  end?: Date;
}