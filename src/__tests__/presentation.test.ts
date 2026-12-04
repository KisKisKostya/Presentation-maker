import { describe, it, expect } from 'vitest';
import { createPresentation, updatePresentationName, savePresentation, loadPresentation } from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';

describe('createPresentation', () => {
  it('should create a presentation with default slide', () => {
    const presentation = createPresentation('My Presentation');
    expect(presentation.name).toBe('My Presentation');
    expect(presentation.slides.length).toBe(1);
    expect(presentation.activeSlideId).toBe(presentation.slides[0].id);
  });

  it('should create a slide with default background', () => {
    const presentation = createPresentation('Test');
    expect(presentation.slides[0].background.type).toBe('none');
    expect(presentation.slides[0].objects.length).toBe(0);
  });
});

describe('updatePresentationName', () => {
  it('should update name of presentation', () => {
    const presentation = createPresentation('Old Name');
    const updated = updatePresentationName(presentation, 'New Name');
    expect(updated.name).toBe('New Name');
  });

  it('should not mutate original presentation', () => {
    const presentation = createPresentation('Old Name');
    updatePresentationName(presentation, 'New Name');
    expect(presentation.name).toBe('Old Name');
  });
});

describe('savePresentation', () => {
  it('should save presentation as string', () => {
    const presentation = createPresentation('Test');
    const json = savePresentation(presentation);
    expect(typeof json).toBe('string');
  });
});

describe('loadPresentation', () => {
  it('should load presentation from string', () => {
    const presentation = createPresentation('Test');
    const json = savePresentation(presentation);
    const loaded = loadPresentation(json);
    expect(loaded.name).toBe('Test');
    expect(loaded.slides.length).toBe(1);
  });

  it('should round-trip equal data', () => {
    const presentation = createPresentation('Test');
    const loaded = loadPresentation(savePresentation(presentation));
    expect(loaded).toEqual(presentation);
  });
});

describe('addSlide', () => {
  it('should add a slide', () => {
    const presentation = createPresentation('Test');
    const updated = addSlide(presentation, 'Второй слайд');
    expect(updated.slides.length).toBe(2);
    expect(updated.slides[1].name).toBe('Второй слайд');
  });

  it('active slide should remain the first', () => {
    const presentation = createPresentation('Test');
    const firstId = presentation.slides[0].id;
    const updated = addSlide(presentation, 'Второй слайд');
    expect(updated.activeSlideId).toBe(firstId);
  });

  it('should not mutate original presentation', () => {
    const presentation = createPresentation('Test');
    addSlide(presentation, 'Второй слайд');
    expect(presentation.slides.length).toBe(1);
  });
});