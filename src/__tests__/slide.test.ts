import { describe, expect, test } from 'vitest';
import { createPresentation } from '../functions/presentation.js';
import { createSlide, addSlide, removeSlides, moveSlide, setActiveSlide, duplicateSlide, setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient, clearSlideBackground } from '../functions/slide.js';

describe('createSlide', () => {
  test('should create slide with given name', () => {
    const slide = createSlide('Тест');
    expect(slide.name).toBe('Тест');
    expect(slide.background.type).toBe('none');
    expect(slide.objects.length).toBe(0);
  });
});

describe('removeSlides', () => {
  test('delete one slide', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');

    const idToDelete = presentation.slides[0].id;
    const updated = removeSlides(presentation, [idToDelete]);

    expect(updated.slides.length).toBe(1);
    expect(updated.slides.some((s) => s.id === idToDelete)).toBe(false);
  });

  test('delete many slides', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    presentation = addSlide(presentation, 'Слайд 3');

    const idsToDelete = [presentation.slides[0].id, presentation.slides[1].id];
    const updated = removeSlides(presentation, idsToDelete);

    expect(updated.slides.length).toBe(1);
  });

  test('should not mutate original presentation', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    const countBefore = presentation.slides.length;

    removeSlides(presentation, [presentation.slides[0].id]);

    expect(presentation.slides.length).toBe(countBefore);
  });
});

describe('moveSlide', () => {
  test('перемещает слайд в начало', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    presentation = addSlide(presentation, 'Слайд 3');

    const lastId = presentation.slides[2].id;
    const updated = moveSlide(presentation, lastId, 0);

    expect(updated.slides[0].id).toBe(lastId);
  });

  test('move to end', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    presentation = addSlide(presentation, 'Слайд 3');

    const firstId = presentation.slides[0].id;
    const updated = moveSlide(presentation, firstId, 2);

    expect(updated.slides[updated.slides.length - 1].id).toBe(firstId);
  });

  test('move to middle', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    presentation = addSlide(presentation, 'Слайд 3');

    const lastId = presentation.slides[2].id;
    const updated = moveSlide(presentation, lastId, 1);

    expect(updated.slides[1].id).toBe(lastId);
  });

  test('should not mutate original presentation', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    const firstId = presentation.slides[0].id;

    moveSlide(presentation, firstId, 1);

    expect(presentation.slides[0].id).toBe(firstId);
  });
});

describe('setActiveSlide', () => {
  test('should set active slide', () => {
    let presentation = createPresentation('Тест');
    presentation = addSlide(presentation, 'Слайд 2');
    const secondId = presentation.slides[1].id;

    const updated = setActiveSlide(presentation, secondId);

    expect(updated.activeSlideId).toBe(secondId);
  });

  test('should ignore unknown slide id', () => {
    const presentation = createPresentation('Тест');
    const updated = setActiveSlide(presentation, 'unknown-id');
    expect(updated.activeSlideId).toBe(presentation.activeSlideId);
  });
});

describe('duplicateSlide', () => {
  test('should duplicate slide with new id', () => {
    const presentation = createPresentation('Тест');
    const originalId = presentation.slides[0].id;

    const updated = duplicateSlide(presentation, originalId);

    expect(updated.slides.length).toBe(2);
    expect(updated.slides[1].id).not.toBe(originalId);
    expect(updated.slides[1].name).toContain('копия');
  });
});

describe('setSlideBackgroundColor', () => {
  test('set backgroundColor', () => {
    const slide = createSlide('Тест');
    const updated = setSlideBackgroundColor(slide, '#ff0000');

    expect(updated.background.type).toBe('solid');
    if (updated.background.type === 'solid') {
      expect(updated.background.color).toBe('#ff0000');
    }
  });

  test('does not change initial slide', () => {
    const slide = createSlide('Тест');
    setSlideBackgroundColor(slide, '#ff0000');

    expect(slide.background.type).toBe('none');
  });
});

describe('setSlideBackgroundImage', () => {
  test('set background image', () => {
    const slide = createSlide('Тест');
    const updated = setSlideBackgroundImage(slide, 'bg.jpg');

    expect(updated.background.type).toBe('image');
    if (updated.background.type === 'image') {
      expect(updated.background.src).toBe('bg.jpg');
    }
  });
});

describe('setSlideBackgroundGradient', () => {
  test('set background gradient', () => {
    const slide = createSlide('Тест');
    const updated = setSlideBackgroundGradient(slide, ['#000', '#fff'], 45);

    expect(updated.background.type).toBe('gradient');
    if (updated.background.type === 'gradient') {
      expect(updated.background.colors).toEqual(['#000', '#fff']);
      expect(updated.background.angle).toBe(45);
    }
  });
});

describe('clearSlideBackground', () => {
  test('clear background', () => {
    let slide = createSlide('Тест');
    slide = setSlideBackgroundColor(slide, '#ff0000');
    const cleared = clearSlideBackground(slide);

    expect(cleared.background.type).toBe('none');
  });
});