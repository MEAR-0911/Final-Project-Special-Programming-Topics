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
   * Obtiene todas las notas aplicando filtros y ordenamiento.
   * REQUISITO: "Las notas pueden ser filtradas u ordenadas y se omite el contenido"
   */
  async findAll(params?: any): Promise<Note[]> {
    const filters: any = {};
    const sortOptions: any = {};

    // logica de filtrado
    // Si el usuario envía "?title=algo", buscamos ese texto dentro del título.
    if (params?.title) {
      filters.title = { $regex: params.title, $options: 'i' };
    }

    // logica de ordenamiento
    // Si el usuario envía "?sort=...", decidimos cómo ordenar.
    if (params?.sort) {
      // Ordenar alfabéticamente por título (A-Z)
      if (params.sort === 'title') {
        sortOptions.title = 1; 
      }
      // Ordenar por fecha de creación (Más antiguas primero, cronológico)
      else if (params.sort === 'createdAt') {
        sortOptions.createdAt = 1; 
      }
      // Ordenar por fecha de modificación (Más recientes primero)
      else if (params.sort === 'updatedAt') {
        sortOptions.updatedAt = -1; 
      }
    } else {
      //default: Si no piden nada, mostramos las creadas más recientemente primero.
      sortOptions.createdAt = -1; 
    }

    //ejecución de la consulta con filtros, orden y exclusión de 'content'
    return this.noteModel
      .find(filters)       // Aplica el filtro (si hay)
      .sort(sortOptions)   // Aplica el orden
      .select('-content')  // Excluye el campo 'content'
      .exec();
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
