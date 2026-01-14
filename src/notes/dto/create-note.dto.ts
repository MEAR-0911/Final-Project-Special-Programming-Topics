import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Data Transfer Object (DTO) para la creación de una nueva nota.
 * * Este objeto define la estructura exacta de los datos que el cliente
 * * debe enviar al hacer una petición POST.
 * * Utiliza decoradores de 'class-validator' para asegurar la integridad de los datos.
 */
export class CreateNoteDto {
  /**
   * Título de la nota.
   * @ApiProperty le dice a Swagger que muestre este campo en la documentación.
   */
  @ApiProperty({
    description: 'El título de la nota',
    example: 'Comprar víveres',
  })
  /**
   * El título de la nota.
   * * Validaciones:
   * - Debe ser una cadena de texto (@IsString).
   * - No puede estar vacío (@IsNotEmpty).
   */
  @IsString()
  @IsNotEmpty()
  title: string;

  /**
   * El contenido principal de la nota.
   * * Validaciones:
   * - Debe ser una cadena de texto (@IsString).
   * - No puede estar vacío (@IsNotEmpty).
   */
  @IsString()
  @IsNotEmpty()
  content: string;
}
