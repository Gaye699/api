import { ApiProperty } from '@nestjs/swagger';

export class SignInDto {
  @ApiProperty()
  grant_type: string;

  @ApiProperty()
  scope: string;

  @ApiProperty()
  access_token: string;
}