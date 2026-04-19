import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('slugify', () => {
    it('should convert to lowercase and replace spaces with hyphens', () => {
      expect(service.slugify('Hello World')).toBe('hello-world');
    });

    it('should handle multiple spaces and mixed case', () => {
      expect(service.slugify(' HELLO world ')).toBe('hello-world');
    });

    it('should handle underscores', () => {
      expect(service.slugify('hello__world')).toBe('hello-world');
    });

    it('should collapse repeated hyphens', () => {
      expect(service.slugify('hello---world')).toBe('hello-world');
    });

    it('should handle mixed separators', () => {
      expect(service.slugify('hello _ world')).toBe('hello-world');
    });

    it('should remove punctuation', () => {
      expect(service.slugify('hello, world!')).toBe('hello-world');
    });

    it('should remove symbols but keep alphanumeric', () => {
      expect(service.slugify('hello@world#test')).toBe('helloworldtest');
    });

    it('should return empty string for empty input', () => {
      expect(service.slugify('')).toBe('');
      expect(service.slugify(' ')).toBe('');
      expect(service.slugify('---')).toBe('');
    });

    it('should handle numbers', () => {
      expect(service.slugify('123 456')).toBe('123-456');
    });

    it('should transliterate unicode characters', () => {
      expect(service.slugify('Café au lait')).toBe('cafe-au-lait');
    });

    it('should return empty string for non-string input', () => {
      expect(service.slugify(null as unknown as string)).toBe('');
      expect(service.slugify(123 as unknown as string)).toBe('');
    });

    it('should support custom separator', () => {
      expect(service.slugify('Hello World', '_')).toBe('hello_world');
    });
  });
});
