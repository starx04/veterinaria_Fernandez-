import { IsString, IsUUID, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';

export class CreateMascotaDto {
    @IsUUID()
    especieId?: string;

    @IsString()
    nombre?: string;

    @IsString()
    chip?: string;


    @IsInt()
    @Min(0)
    peso?: number;


    @IsInt()
    @Min(0)
    edad?: number;

    @IsBoolean()
    @IsOptional()
    vacunada?: boolean;
    static especieId: any;

}