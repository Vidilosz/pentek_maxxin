import { IsBoolean, Min, IsInt, IsOptional, IsString, Matches } from "class-validator";

export class CreateTicketDto {
    @IsString()
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[\d]{3}$/)
    licensePlate:string;

    @IsInt()
    @Min(1)
    speed:number;

    @IsInt()
    @Min(0)
    fine:number;

    @IsBoolean()
    @IsOptional()
    active?:boolean;
}
