import { describe, expect, test } from 'vitest';
import { createSlide } from '../functions/slide.js';
import { addTextObject, addImageObject, moveObject, resizeObject, updateTextObjectStyle, removeObject } from '../functions/objects.js';

describe('addTextObject', () => {
  test('should add text object', () => {
    const slide = createSlide('Тест');
    const updated = addTextObject(slide, 'Привет!', 10, 20, 100, 50, 'Arial', 16, '#000000');

    expect(updated.objects.length).toBe(1);
    expect(updated.objects[0].type).toBe('text');
    const textObj = updated.objects[0];
    if (textObj.type === 'text') {
      expect(textObj.content).toBe('Привет!');
    }
  });

  test('should not mutate original slide', () => {
    const slide = createSlide('Тест');
    addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    expect(slide.objects.length).toBe(0);
  });
});

describe('addImageObject', () => {
  test('should add image object', () => {
    const slide = createSlide('Тест');
    const updated = addImageObject(slide, 'photo.jpg', 0, 0, 200, 150);

    expect(updated.objects.length).toBe(1);
    expect(updated.objects[0].type).toBe('image');
    const imgObj = updated.objects[0];
    if (imgObj.type === 'image') {
      expect(imgObj.src).toBe('photo.jpg');
    }
  });
});

describe('moveObject', () => {
  test('should move object', () => {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    const id = slide.objects[0].id;

    const updated = moveObject(slide, id, 300, 400);

    expect(updated.objects[0].x).toBe(300);
    expect(updated.objects[0].y).toBe(400);
  });

  test('should not mutate original slide', () => {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    const id = slide.objects[0].id;

    moveObject(slide, id, 300, 400);

    expect(slide.objects[0].x).toBe(0);
  });
});

describe('resizeObject', () => {
  test('should resize object', () => {
    let slide = createSlide('Тест');
    slide = addImageObject(slide, 'photo.jpg', 0, 0, 100, 100);
    const id = slide.objects[0].id;

    const updated = resizeObject(slide, id, 400, 300);

    expect(updated.objects[0].width).toBe(400);
    expect(updated.objects[0].height).toBe(300);
  });
});

describe('updateTextObjectStyle', () => {
  test('should update text object style', () => {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    const id = slide.objects[0].id;

    const updated = updateTextObjectStyle(slide, id, 'Times New Roman', 24, '#ff0000');

    const obj = updated.objects[0];
    if (obj.type === 'text') {
      expect(obj.fontFamily).toBe('Times New Roman');
      expect(obj.fontSize).toBe(24);
      expect(obj.color).toBe('#ff0000');
    }
  });

  test('should not change non-text object', () => {
    let slide = createSlide('Тест');
    slide = addImageObject(slide, 'photo.jpg', 0, 0, 100, 100);
    const id = slide.objects[0].id;

    const updated = updateTextObjectStyle(slide, id, 'Times New Roman', 24, '#ff0000');

    expect(updated.objects[0].type).toBe('image');
  });
});

describe('removeObject', () => {
  test('should delete object', () => {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    const id = slide.objects[0].id;

    const updated = removeObject(slide, id);

    expect(updated.objects.length).toBe(0);
  });

  test('should not mutate original slide', () => {
    let slide = createSlide('Тест');
    slide = addTextObject(slide, 'Текст', 0, 0, 100, 50, 'Arial', 16, '#000');
    const id = slide.objects[0].id;

    removeObject(slide, id);

    expect(slide.objects.length).toBe(1);
  });
});