import { PartialType } from '@nestjs/swagger';
import { CreateNoteDto } from './create-note.dto';

/**
 * Data Transfer Object (DTO) para la actualización de una nota.
 * * ¿Qué hace PartialType aquí?
 * 1. Toma todas las propiedades de CreateNoteDto (title, content).
 * 2. Las marca como OPCIONALES (no hace falta enviar las dos).
 * 3. Hereda las validaciones (@IsString, @IsNotEmpty) por si deciden enviarlas.
 * 4. Hereda los decoradores @ApiProperty para que Swagger sepa cómo documentarlo.
 */
export class UpdateNoteDto extends PartialType(CreateNoteDto) {}
