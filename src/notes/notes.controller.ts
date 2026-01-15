import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { ApiBody } from '@nestjs/swagger';
import { ApiQuery } from '@nestjs/swagger';

/**
 * Controlador de Notas.
 * * Maneja las rutas entrantes que empiezan por '/notes'.
 * * Se encarga de recibir las peticiones HTTP, validar los datos de entrada (DTOs)
 * * y delegar la lógica al NotesService.
 */
@Controller('notes')
export class NotesController {
  /**
   * Inyecta el servicio de notas para delegar la lógica de negocio.
   * @param {NotesService} notesService - Instancia del servicio de notas.
   */
  constructor(private readonly notesService: NotesService) {}

  /**
   * Endpoint para crear una nueva nota.
   * * Ruta: POST /notes
   * * Código de respuesta: 201 (Created)
   *
   * @param {CreateNoteDto} createNoteDto - Datos validados del cuerpo de la petición.
   * @returns {Promise<Note>} La nota recién creada.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createNoteDto: CreateNoteDto) {
    return this.notesService.create(createNoteDto);
  }

  /**
   * Endpoint para obtener el listado general de notas.
   * * Ruta: GET /notes
   * * Soporta filtrado y ordenamiento mediante parámetros de consulta (query params).
   * * REGLA DE NEGOCIO: La respuesta excluye el campo 'content'.
   *
   * @param {any} query - Filtros opcionales (ej: ?title=Tarea&sort=createdAt).
   * @returns {Promise<Note[]>} Lista de notas (sin contenido).
   */
  @Get()
  @ApiQuery({
    name: 'title',
    required: false,
    description: 'Filtrar por título',
  })
  @ApiQuery({
    name: 'sort',
    required: false,
    description: 'Ordenar por: title, createdAt, updatedAt',
  })
  findAll(@Query('title') title?: string, @Query('sort') sort?: string) {
    return this.notesService.findAll({ title, sort });
  }

  /**
   * Endpoint para actualizar una nota existente.
   * * Ruta: PATCH /notes/:id
   * * Solo actualiza los campos enviados en el cuerpo (title, content).
   * * La fecha de modificación se actualiza automáticamente en la base de datos[cite: 19].
   *
   * @param {string} id - El identificador de la nota a modificar.
   * @param {UpdateNoteDto} updateNoteDto - Datos a modificar.
   * @returns {Promise<Note>} La nota actualizada.
   */
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNoteDto: UpdateNoteDto) {
    return this.notesService.update(id, updateNoteDto);
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          items: { type: 'string' },
          description: 'Arreglo de IDs de notas. Enviar [] para borrar todo.',
          example: ['64f1a2...', '64f1b5...'],
        },
      },
      required: ['ids'],
    },
  })
  remove(@Body('ids') ids: string[]) {
    return this.notesService.remove(ids);
  }

  /**
   * Endpoint para buscar una nota específica por su ID.
   * * Ruta: GET /notes/:id
   * * REGLA DE NEGOCIO: La respuesta incluye todos los datos, incluido el contenido.
   *
   * @param {string} id - El identificador único de la nota.
   * @returns {Promise<Note>} La nota completa encontrada.
   */

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.notesService.findOne(id);
  }
}
