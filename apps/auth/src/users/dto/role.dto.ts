import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class RoleDTo{
    @IsOptional()
    @IsNumber()
    id?: number;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;
}