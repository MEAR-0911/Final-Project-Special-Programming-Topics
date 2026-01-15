import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Note, NoteDocument } from '../schemas/note.schema';
import { NoteRepository } from '../interfaces/note-repository.interface';

/**
 * Implementación del repositorio de notas usando Mongoose (MongoDB).
 * * Esta clase cumple con el contrato definido en NoteRepository.
 * * Se encarga de traducir las operaciones genéricas a comandos específicos de MongoDB.
 */
@Injectable()
export class MongooseNoteRepository implements NoteRepository {
  /**
   * Constructor del repositorio.
   * Inyecta el modelo de Mongoose para poder interactuar con la colección 'notes'.
   *
   * @param {Model<NoteDocument>} noteModel - El modelo de Mongoose para la entidad Note.
   */
  constructor(
    @InjectModel(Note.name) private readonly noteModel: Model<NoteDocument>,
  ) {}
  /**
   * Crea una nueva nota en la base de datos.
   * * Mongoose maneja automáticamente 'createdAt' y el '_id'.
   *
   * @param {Partial<Note>} note - Datos de la nota.
   * @returns {Promise<Note>} La nota guardada.
   */
  async create(note: Partial<Note>): Promise<Note> {
    const newNote = new this.noteModel(note);
    return newNote.save();
  }

  /**
   * Obtiene todas las notas de la base de datos.
   * * REGLA DE NEGOCIO CUMPLIDA: Excluye el campo 'content' de los resultados.
   *
   * @param filters - Criterios de filtrado u ordenamiento (opcional).
   * @returns {Promise<Note[]>} Lista de notas sin el contenido.
   */
  async findAll(filters?: any): Promise<Note[]> {
    // .select('-content') indica explícitamente que NO se devuelva el campo content
    // .exec() ejecuta la consulta
    return this.noteModel.find(filters).select('-content').exec();
  }

  /**
   * Actualiza una nota existente.
   * * { new: true } asegura que devuelva el objeto ya actualizado, no el viejo.
   * * Mongoose actualiza automáticamente 'updatedAt' gracias al timestamp.
   *
   * @param {string} id - ID de la nota a editar.
   * @param {Partial<Note>} note - Datos a modificar.
   * @returns {Promise<Note | null>} La nota actualizada.
   */
  async update(id: string, note: Partial<Note>): Promise<Note | null> {
    return this.noteModel.findByIdAndUpdate(id, note, { new: true }).exec();
  }

  /**
   * Elimina una o varias notas basándose en una lista de IDs.
   * * Utiliza el operador $in de Mongo para borrar múltiples documentos en una sola operación.
   *
   * @param {string[]} ids - Arreglo de IDs a eliminar.
   * @returns {Promise<boolean>} True si se borró al menos una nota.
   */
  async delete(ids: string[]): Promise<boolean> {
    // Si pasas un solo ID ['1'] o varios ['1', '2'], $in lo gestiona perfectamente.
    const result = await this.noteModel
      .deleteMany({ _id: { $in: ids } })
      .exec();
    return result.deletedCount > 0;
  }

  /**
   * Busca una nota específica por su ID.
   * * Devuelve todos los datos, incluyendo el contenido.
   *
   * @param {string} id - Identificador de la nota.
   * @returns {Promise<Note | null>} La nota completa o null si no existe.
   */
  async findById(id: string): Promise<Note | null> {
    return this.noteModel.findById(id).exec();
  }
}
