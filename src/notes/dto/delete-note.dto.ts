import { IsArray, IsMongoId, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DeleteNotesDto {
  @ApiProperty({
    description: 'Lista de IDs de las notas a eliminar',
    example: ['65a1b...', '65a2c...'],
  })
  @IsArray() // Verifica que sea una lista []
  @IsNotEmpty() // Que no venga vacía
  @IsMongoId({ each: true }) // Verifica que CADA elemento de la lista sea un ID válido
  ids: string[];
}
