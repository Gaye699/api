import { ApiProperty } from '@nestjs/swagger';
import { PizzaFlavor } from '../entities/pizza.entity';

import { IsNotEmpty, MaxLength, IsDefined, Min, IsEnum, IsOptional, IsBoolean } from 'class-validator';

export class CreatePizzaDto {
  @ApiProperty()
  @IsNotEmpty() // Le nom ne doit pas être vide [cite: 439, 440]
  @MaxLength(100) // Le nom ne doit pas dépasser 100 caractères [cite: 441]
  name: string;

  @ApiProperty()
  @IsDefined()
  flavor: PizzaFlavor;

  @ApiProperty()
  speciality: boolean;

  @ApiProperty()
  @IsDefined()
  @Min(0) // Le prix ne peut pas être négatif [cite: 448, 450]
  price: number;

  @ApiProperty()
  end?: Date;
}