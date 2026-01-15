import { Test, TestingModule } from '@nestjs/testing';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';

describe('NotesController', () => {
  let controller: NotesController;
  // Mock del Servicio (El controlador confía en el servicio)
  const mockNotesService = {
    create: jest.fn((dto) => ({ _id: '1', ...dto })),
    findAll: jest.fn(() => []),
    findOne: jest.fn((id) => ({ _id: id, title: 'Test' })),
    update: jest.fn((id, dto) => ({ _id: id, ...dto })),
    remove: jest.fn(() => true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotesController],
      providers: [
        {
          provide: NotesService,
          useValue: mockNotesService,
        },
      ],
    }).compile();

    controller = module.get<NotesController>(NotesController);
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });

  it('create() debería llamar al servicio', async () => {
    const dto = { title: 'Nueva', content: 'Nota' };
    await controller.create(dto);
    expect(mockNotesService.create).toHaveBeenCalledWith(dto);
  });

  it('findAll() debería retornar notas', async () => {
    await controller.findAll({}); // Enviamos query params vacíos
    expect(mockNotesService.findAll).toHaveBeenCalled();
  });
});
