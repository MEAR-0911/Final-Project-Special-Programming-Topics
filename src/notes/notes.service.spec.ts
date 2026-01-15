import { Test, TestingModule } from '@nestjs/testing';
import { NotesService } from './notes.service';
import { NotFoundException } from '@nestjs/common';

// Creamos el "Falso Repositorio" (Mock)
// Simulamos solo las funciones que usa el servicio para no conectar a Mongo real
const mockNoteRepository = {
  create: jest.fn(),
  findAll: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('NotesService', () => {
  let service: NotesService;
  beforeEach(async () => {
    //Configuramos el módulo de prueba
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotesService,
        {
          provide: 'NoteRepository',
          useValue: mockNoteRepository, // Usamos el objeto falso
        },
      ],
    }).compile();
    service = module.get<NotesService>(NotesService);
    jest.clearAllMocks(); // Limpiamos los contadores de las funciones falsas
  });
  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });
  // --- PRUEBA DE CREAR ---
  describe('create', () => {
    it('debería guardar una nota exitosamente', async () => {
      const dto = { title: 'Test', content: 'Contenido' };
      // Le decimos al mock qué devolver cuando lo llamen (simulamos éxito)
      mockNoteRepository.create.mockResolvedValue({ ...dto, _id: '123', createdAt: new Date() });
      const result = await service.create(dto);
      expect(result).toHaveProperty('_id'); // Verificamos que devuelva un ID
      expect(mockNoteRepository.create).toHaveBeenCalled(); // Verificamos que el repo fue llamado
    });
  });

  // --- PRUEBA DE LISTAR ---
  describe('findAll', () => {
    it('debería retornar un array de notas', async () => {
      const mockNotes = [{ title: 'Nota 1' }, { title: 'Nota 2' }];
      mockNoteRepository.findAll.mockResolvedValue(mockNotes);
      const result = await service.findAll();
      expect(result).toEqual(mockNotes);
      expect(mockNoteRepository.findAll).toHaveBeenCalled();
    });
  });

  // --- PRUEBA DE BUSCAR POR ID ---
  describe('findOne', () => {
    it('debería retornar una nota si existe', async () => {
      const mockNote = { _id: '123', title: 'Test' };
      mockNoteRepository.findById.mockResolvedValue(mockNote);
      const result = await service.findOne('123');
      expect(result).toEqual(mockNote);
    });
    it('debería lanzar error si no existe', async () => {
      mockNoteRepository.findById.mockResolvedValue(null); // Simulamos que no encuentra nada
      // Esperamos que la llamada lance un NotFoundException
      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });
  
  // --- PRUEBA DE ACTUALIZAR (Faltaba esta) ---
  describe('update', () => {
    it('debería actualizar una nota si existe', async () => {
      const dto = { title: 'Título Nuevo' };
      const mockNote = { _id: '123', title: 'Título Nuevo', content: 'Viejo' };
      // Simulamos que la actualización devuelve la nota modificada
      mockNoteRepository.update.mockResolvedValue(mockNote);
      const result = await service.update('123', dto);
      expect(result).toEqual(mockNote);
      expect(mockNoteRepository.update).toHaveBeenCalled();
    });
    it('debería lanzar error si intenta actualizar algo que no existe', async () => {
      mockNoteRepository.update.mockResolvedValue(null); // Simulamos que no encontró nada
      await expect(service.update('999', {})).rejects.toThrow(NotFoundException);
    });
  });
});
