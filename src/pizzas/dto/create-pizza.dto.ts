import { PizzaFlavor } from '../entities/pizza.entity';

import { IsNotEmpty, MaxLength, IsDefined, Min, IsEnum, IsOptional, IsBoolean } from 'class-validator';

export class CreatePizzaDto {
  @IsNotEmpty()
  @MaxLength(100) // Le nom ne doit pas dépasser 100 caractères [cite: 441]
  name: string;

  @IsDefined()
  @IsEnum(PizzaFlavor) // Vérifie que la saveur est bien "T" ou "C" [cite: 442, 443]
  flavor: PizzaFlavor;

  @IsOptional()
  @IsBoolean() // Ce champ est facultatif car l'entité a une valeur par défaut [cite: 444, 446]
  speciality: boolean;

  @IsDefined()
  @Min(0) // Le prix ne peut pas être négatif [cite: 448, 450]
  price: number;

  @IsOptional()
  end?: Date;
}