import { PassportStrategy } from '@nestjs/passport';
import * as bcrypt from 'bcryptjs';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { BasicStrategy } from 'passport-http';
import { UsersService } from '../../../users/users.service';

@Injectable()
export class MyBasicStrategy extends PassportStrategy(BasicStrategy) {
    constructor(private users: UsersService) {
        super();
    }

    async validate(login: string, password: string): Promise<any> {
        const user = await this.users.findByEmail(login);
        if (user && await bcrypt.compare(password, user.hash)) {
            return user;
        }
        throw new UnauthorizedException();
    }
}