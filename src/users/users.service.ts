
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

// This should be a real class/interface representing a user entity
export type User = any;

@Injectable()
export class UsersService {
  private readonly users = [
    {
      userId: 1,
      login: 'john@mail.com',
      hash: '$2b$10$CqxAmEM3TA3ctEZ9dajBduMs8w5HYnJB3NOdaHITXE4qbEGn6odRq',
    },
    {
      userId: 2,
      login: 'maria@mail.com',
      hash: '$2b$10$EctL/IDZ9pPl2J4yE8HGSejwYKYyzlkC6v4F2An3X9PyscQGXPxgK',
    },
  ];

  async findOne(login: string): Promise<User | undefined> {
    return this.users.find(user => user.login === login );
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.findOne(email);
  }
}
