import { IsString, IsUUID, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';

export class CreateMascotaDto {
    @IsUUID()
    especieId?: string;

    @IsString()
    nombre?: string;

    @IsString()
    chip?: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    peso?: number;

    @IsOptional()
    @IsInt()
    @Min(0)
    edad?: number;

    @IsBoolean()
    @IsOptional()
    vacunada?: boolean;

}