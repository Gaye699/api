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
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  @Index({ unique: true })
  name: string;

  @Column({
    type: 'enum',
    enum: PizzaFlavor,
    default: PizzaFlavor.MARGHERITA,
  })
  flavor: PizzaFlavor;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  price: number;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ default: true })
  available: boolean;
}