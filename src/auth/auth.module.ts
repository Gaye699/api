
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TokenController } from './token/token.controller';
import { MyBasicStrategy } from './security/strategies/my-basic.strategy';
import { UsersService } from 'src/users/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { User } from '../users/entities/user.entity';

@Module({
  controllers: [TokenController],
  providers: [UsersService, MyBasicStrategy],
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || "banana",
      signOptions: {
        audience: process.env.JWT_AUDIENCE || "pizzapi.com"
      },
    }),
    TypeOrmModule.forFeature([User]),
  ],
})
export class AuthModule {}
