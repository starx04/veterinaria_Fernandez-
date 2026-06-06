import { IsString, IsUUID, IsInt, IsBoolean, IsOptional, Min } from 'class-validator';

export class UpdateMascotaDto {
    @IsUUID()
    especieId?: string;
    
    @IsOptional()
    @IsString()
    nombre?: string;
    
    @IsOptional()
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
    static planId: any;

}