import {
  IsEmail,
  IsStrongPassword,
  IsOptional,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { RoleDTo } from './role.dto';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;

  @IsOptional()
  @IsArray()
  @ValidateNested()
  @Type(() => RoleDTo)
  roles?: RoleDTo[];
}
