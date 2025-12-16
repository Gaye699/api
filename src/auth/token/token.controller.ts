import { Controller, Get, Request, UseGuards } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ApiOperation, ApiUnauthorizedResponse, ApiOkResponse } from "@nestjs/swagger";
import { AuthGuard } from "@nestjs/passport";
import { SignInDto } from "../dto/sign-in.dto";
import { User } from "../../users/users.service";

@Controller('auth/token')
export class TokenController {
    constructor(private jwtService: JwtService) {}

    @ApiOperation({ description: "Authenticate a user"})
    @ApiUnauthorizedResponse({ description: 'Authentification failed' })
    @ApiOkResponse({ description: 'Logged in user',
        type: SignInDto
     })
    @Get()
    @UseGuards(AuthGuard('basic'))
    async signIn(@Request() request) {
        const user = request.user as User;
        const cr = new  SignInDto();
        cr.grant_type = 'password';
        cr.scope = "*";
        cr.access_token = await this.jwtService.sign ({
            id: user.id,
            role: user.role,
        }, {
            subject: user.email,
            expiresIn: '1h',
        });
        return cr; 
    }
}
    