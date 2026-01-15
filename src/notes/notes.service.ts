import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { NoteRepository } from './interfaces/note-repository.interface';
import { Note } from './schemas/note.schema';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

/**
 * Servicio encargado de la lógica de negocio para las notas.
 * * Este servicio actúa como intermediario entre el controlador (que recibe las peticiones)
 * * y el repositorio (que maneja los datos).
 * * No conoce si la base de datos es Mongo o SQL, solo interactúa con la interfaz NoteRepository.
 */
@Injectable()
export class NotesService {
  /**
   * Constructor del servicio.
   * Inyecta la dependencia del repositorio usando el token 'NoteRepository'.
   * * @param {NoteRepository} noteRepository - La implementación del repositorio de notas.
   */
  constructor(
    @Inject('NoteRepository') private readonly noteRepository: NoteRepository,
  ) {}

  /**
   * Crea una nueva nota aplicando las reglas de negocio necesarias.
   *
   * @param {CreateNoteDto} createNoteDto - Objeto con los datos de la nota a crear (validados previamente).
   * @returns {Promise<Note>} La nota creada.
   */
  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    return this.noteRepository.create(createNoteDto);
  }

  /**
   * Obtiene el listado de notas.
   * * Puede recibir filtros u opciones de ordenamiento.
   *
   * @param query - Parámetros de consulta (filtros, orden, etc.) provenientes de la URL.
   * @returns {Promise<Note[]>} Lista de notas encontradas.
   */
  async findAll(query?: any): Promise<Note[]> {
    // Aquí podríamos añadir lógica extra para procesar los filtros si fuera necesario
    return this.noteRepository.findAll(query);
  }

  /**
   * Actualiza una nota existente.
   * * Primero verifica que la nota exista antes de intentar actualizarla.
   *
   * @param {string} id - Identificador de la nota.
   * @param {UpdateNoteDto} updateNoteDto - Datos a actualizar.
   * @returns {Promise<Note>} La nota ya actualizada.
   * @throws {NotFoundException} Si la nota a actualizar no existe.
   */
  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const updatedNote = await this.noteRepository.update(id, updateNoteDto);
    if (!updatedNote) {
      throw new NotFoundException(
        `No se pudo actualizar: La nota con ID "${id}" no existe`,
      );
    }
    return updatedNote;
  }

  /**
   * Elimina una o varias notas.
   * * El requisito especifica que se pueden recibir varios identificadores.
   *
   * @param {string[]} ids - Arreglo de IDs de las notas a eliminar.
   */
  async remove(ids: string[]): Promise<boolean> {
    if (!ids || ids.length === 0) {
      throw new BadRequestException(
        'Debes proporcionar al menos un ID para eliminar.',
      );
    }
    const success = await this.noteRepository.delete(ids);
    if (!success) {
      throw new NotFoundException(
        `No se encontraron notas con los IDs proporcionados.`,
      );
    }
    return success;
  }

  /**
   * Busca una nota específica por su ID.
   * * Si la nota no existe, lanza una excepción HTTP 404 (Not Found).
   *
   * @param {string} id - El identificador único de la nota.
   * @returns {Promise<Note>} La nota encontrada.
   * @throws {NotFoundException} Si el ID no corresponde a ninguna nota.
   */
  async findOne(id: string): Promise<Note> {
    const note = await this.noteRepository.findById(id);
    if (!note) {
      throw new NotFoundException(
        `La nota con el ID "${id}" no fue encontrada`,
      );
    }
    return note;
  }
}
