import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePizzaDto } from './dto/create-pizza.dto';
import { UpdatePizzaDto } from './dto/update-pizza.dto';
import { Pizza } from './entities/pizza.entity';

@Injectable()
export class PizzasService {
  constructor(
    @InjectRepository(Pizza)
    private readonly pizzaRepository: Repository<Pizza>,
  ) {}
  
  //Create a new pizza
  async create(createPizzaDto: CreatePizzaDto): Promise<Pizza> {
    const pizza = this.pizzaRepository.create(createPizzaDto);
    return await this.pizzaRepository.save(pizza);
  }

  //Retrieve all pizzas
  async findAll(): Promise<Pizza[]> {
    return await this.pizzaRepository.find();
  }

  //Retrieve a single pizza by ID
  async findOne(id: number): Promise<Pizza> {
    const pizza = await this.pizzaRepository.findOneBy({ id });
    if (!pizza) {
      throw new NotFoundException(`Pizza with ID ${id} not found`);
    }
    return pizza;
  }

  //Update a pizza by ID
   async update(id: number, updatePizzaDto: UpdatePizzaDto): Promise<Pizza> {
    await this.pizzaRepository.update(id, updatePizzaDto);
    return this.findOne(id);
  }

  //Remove a pizza by ID
  async remove(id: number): Promise<void> {
    await this.pizzaRepository.delete(id);
  }
}
