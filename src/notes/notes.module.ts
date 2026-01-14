import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Note, NoteSchema } from './schemas/note.schema';
import { MongooseNoteRepository } from './repositories/mongoose-note.repository';

/**
 * Módulo de Notas (NotesModule).
 * * Este módulo es el encargado de agrupar toda la funcionalidad relacionada
 * con la gestión de notas.
 * * Responsabilidades:
 * 1. Importar el esquema de Mongoose para permitir la inyección del modelo en la base de datos.
 * 2. Registrar los controladores que manejarán las rutas HTTP.
 * 3. Registrar los proveedores (servicios y repositorios) que manejarán la lógica.
 */
@Module({
  imports: [
    /**
     * MongooseModule.forFeature registra los esquemas en el ámbito de este módulo.
     */
    MongooseModule.forFeature([
      { name: Note.name, schema: NoteSchema },
    ]),
  ],
  controllers: [NotesController],
  providers: [NotesService,
    {
      provide: 'NoteRepository',
      useClass: MongooseNoteRepository,
    },]
})
export class NotesModule {}
