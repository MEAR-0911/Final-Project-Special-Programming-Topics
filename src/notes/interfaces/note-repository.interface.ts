import { Note } from '../schemas/note.schema';

/**
 * Clase Abstracta que define el contrato para el repositorio de notas.
 * Al usar 'abstract class' en lugar de 'interface', evitamos errores de
 * inyección de dependencias en NestJS/TypeScript.
 */
export abstract class NoteRepository {
  /**
   * Crea una nueva nota en la base de datos.
   *
   * @param {Partial<Note>} note - Los datos de la nota a crear (título, contenido, etc.).
   * @returns {Promise<Note>} Una promesa que resuelve con la nota recién creada.
   */
  abstract create(note: Partial<Note>): Promise<Note>;
  /**
   * Obtiene un listado de notas que coincidan con los filtros opcionales.
   * Si no hay filtros, devuelve todas las notas.
   *
   * @param filters - Objeto con criterios de filtrado y ordenamiento (opcional).
   * @returns {Promise<Note[]>} Una promesa que resuelve con un arreglo de notas.
   */
  abstract findAll(filters?: any): Promise<Note[]>;

  /**
   * Actualiza los datos de una nota existente.
   *
   * @param {string} id - El identificador de la nota a actualizar.
   * @param {Partial<Note>} note - Los campos que se desean modificar.
   * @returns {Promise<Note | null>} Una promesa que resuelve con la nota actualizada o null si no se encontró.
   */
  abstract update(id: string, note: Partial<Note>): Promise<Note | null>;

  /**
   * Elimina de forma permanente las notas correspondientes a los IDs proporcionados.
   * @param {string[]} ids - Arreglo de IDs a eliminar.
   * @returns {Promise<boolean>} True si se borró al menos una nota.
   */
  abstract delete(ids: string[]): Promise<boolean>;
  /**
   * Busca una nota específica por su identificador único.
   *
   * @param {string} id - El identificador único de la nota.
   * @returns {Promise<Note | null>} Una promesa que resuelve con la nota encontrada o null si no existe.
   */
  abstract findById(id: string): Promise<Note | null>;
}
