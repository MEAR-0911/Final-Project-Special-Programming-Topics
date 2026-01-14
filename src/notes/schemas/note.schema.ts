import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

/**
 * Tipo que representa el documento de la nota hidratado por Mongoose.
 * Combina la clase Note con los métodos propios de un documento de MongoDB.
 */
export type NoteDocument = HydratedDocument<Note>;

/**
 * Esquema que define la estructura de una nota en la base de datos.
 * * @class Note
 * @property {string} title - Título de la nota.
 * @property {string} content - Contenido principal de la nota.
 * * La opción { timestamps: true } genera automáticamente:
 * - createdAt: Fecha de creación.
 * - updatedAt: Fecha de última modificación.
 */
@Schema({ timestamps: true })
export class Note {
  
  /**
   * Título de la nota.
   * Es un campo obligatorio.
   */
  @Prop({ required: true })
  title: string;

  /**
   * Contenido o cuerpo de la nota de texto.
   * Es un campo obligatorio.
   */
  @Prop({ required: true })
  content: string;
}

/**
 * Esquema de Mongoose generado a partir de la clase Note.
 * Se utiliza para registrar el modelo en el módulo.
 */
export const NoteSchema = SchemaFactory.createForClass(Note);