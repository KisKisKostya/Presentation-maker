import type { Slide } from '../types/slide.js';
import { dispatch } from '../editor.js';
import { setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient, clearSlideBackground } from '../functions/slide.js';
import { addTextObject, updateTextObjectStyle } from '../functions/objects.js';
import { Button } from './Button.js';
import styles from '../styles/SlideProperties.module.css';

interface Props {
  slide: Slide;
  selectedObjectIds?: string[];
  onSelectionClear?: () => void;
}

function SlideProperties({ slide, selectedObjectIds = [], onSelectionClear }: Props) {
  const selected = slide.objects.find(object => object.id === selectedObjectIds[0]);
  const selectedText = selected?.type === 'text' ? selected : null;

  const modifySlide = (modifier: (s: Slide, params: any) => Slide, params?: any) => {
    dispatch((presentation, p) => {
      const active = presentation.slides.find(s => s.id === presentation.activeSlideId);
      if (!active) return presentation;
      const updated = modifier(active, p);
      return { ...presentation, slides: presentation.slides.map(s => s.id === updated.id ? updated : s) };
    }, params);
  };

  const updateSelectedText = (field: 'fontFamily' | 'fontSize' | 'color', value: string) => {
    if (!selectedText) return;
    dispatch(model => {
      const active = model.slides.find(s => s.id === model.activeSlideId);
      if (!active) return model;
      const updated = active.objects.map(object => {
        if (object.id !== selectedText.id || object.type !== 'text') return object;
        if (field === 'fontFamily') return { ...object, fontFamily: value };
        if (field === 'fontSize') return { ...object, fontSize: Math.max(8, Math.min(120, Number(value) || 8)) };
        return { ...object, color: value };
      });
      return { ...model, slides: model.slides.map(s => s.id === active.id ? { ...active, objects: updated } : s) };
    });
  };

  const handleAddText = () => modifySlide((s) => addTextObject(s, 'Новый текст', 50, 50, 240, 60, 'Arial', 24, '#111111'));
  const handleBgImage = () => {
    const url = prompt('Вставьте URL изображения для фона:');
    if (url) modifySlide(setSlideBackgroundImage, url);
  };
  const handleGradient = () => {
    const first = prompt('Первый цвет градиента:', '#dbeafe');
    if (!first) return;
    const second = prompt('Второй цвет градиента:', '#7c3aed');
    if (second) modifySlide(setSlideBackgroundGradient, [[first, second], 135]);
  };

  return (
    <div className={styles.properties}>
      <h3>Свойства слайда</h3>
      <div className={styles.section}>
        <label>Цвет фона</label>
        <input type="color" value={slide.background.type === 'solid' ? slide.background.color : '#ffffff'} onChange={e => modifySlide(setSlideBackgroundColor, e.target.value)} />
        <Button text="Фон-картинка по URL" onClick={handleBgImage} />
        <Button text="Градиент" onClick={handleGradient} />
        <Button text="Убрать фон" onClick={() => modifySlide(clearSlideBackground)} />
      </div>
      <div className={styles.section}>
        <Button text="+ Добавить текст" onClick={handleAddText} />
      </div>
      <div className={styles.section}>
        <h3>Выделенный объект</h3>
        {!selected && <span>Выберите объект на слайде</span>}
        {selected && <span>{selected.type === 'text' ? 'Текстовый блок' : 'Изображение'}</span>}
        {selectedText && <>
          <label>Шрифт</label>
          <select value={selectedText.fontFamily} onChange={e => updateSelectedText('fontFamily', e.target.value)}>
            <option>Arial</option><option>Georgia</option><option>Verdana</option><option>Tahoma</option><option>Times New Roman</option><option>Courier New</option>
          </select>
          <label>Размер текста</label>
          <input type="number" min="8" max="120" value={selectedText.fontSize} onChange={e => updateSelectedText('fontSize', e.target.value)} />
          <label>Цвет текста</label>
          <input type="color" value={selectedText.color} onChange={e => updateSelectedText('color', e.target.value)} />
        </>}
        {selected && <Button text="Снять выделение" onClick={() => onSelectionClear?.()} />}
      </div>
    </div>
  );
}

export { SlideProperties };
