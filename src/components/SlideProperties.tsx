import type { Slide } from '../types/slide.js';
import { useAppDispatch } from '../store/hooks.js';
import {
  setSlideBackgroundColor, setSlideBackgroundImage, setSlideBackgroundGradient,
  clearSlideBackground, addTextObject, updateTextObjectStyle,
} from '../store/slices/presentationSlice.js';
import { Button } from './Button.js';
import styles from '../styles/SlideProperties.module.css';

interface Props {
  slide: Slide;
  selectedObjectIds?: string[];
  onSelectionClear?: () => void;
}

function SlideProperties({ slide, selectedObjectIds = [], onSelectionClear }: Props) {
  const dispatch = useAppDispatch();
  const selected = slide.objects.find(object => object.id === selectedObjectIds[0]);
  const selectedText = selected?.type === 'text' ? selected : null;

  const handleAddText = () => dispatch(addTextObject({
    content: 'Новый текст', x: 50, y: 50, width: 240, height: 60,
    fontFamily: 'Arial', fontSize: 24, color: '#111111',
  }));
  const handleBgImage = () => {
    const url = prompt('Вставьте URL изображения для фона:');
    if (url) dispatch(setSlideBackgroundImage({ imageUrl: url }));
  };
  const handleGradient = () => {
    const first = prompt('Первый цвет градиента:', '#dbeafe');
    if (!first) return;
    const second = prompt('Второй цвет градиента:', '#7c3aed');
    if (second) dispatch(setSlideBackgroundGradient({ colors: [first, second], angle: 135 }));
  };

  const updateSelectedText = (field: 'fontFamily' | 'fontSize' | 'color', value: string) => {
    if (!selectedText) return;
    dispatch(updateTextObjectStyle({
      objectId: selectedText.id,
      fontFamily: field === 'fontFamily' ? value : selectedText.fontFamily,
      fontSize: field === 'fontSize' ? Math.max(8, Math.min(120, Number(value) || 8)) : selectedText.fontSize,
      color: field === 'color' ? value : selectedText.color,
    }));
  };

  return (
    <div className={styles.properties}>
      <h3>Свойства слайда</h3>
      <div className={styles.section}>
        <label>Цвет фона</label>
        <input type="color" value={slide.background.type === 'solid' ? slide.background.color : '#ffffff'} onChange={event => dispatch(setSlideBackgroundColor({ color: event.target.value }))} />
        <Button text="Фон-картинка по URL" onClick={handleBgImage} />
        <Button text="Градиент" onClick={handleGradient} />
        <Button text="Убрать фон" onClick={() => dispatch(clearSlideBackground())} />
      </div>
      <div className={styles.section}><Button text="+ Добавить текст" onClick={handleAddText} /></div>
      <div className={styles.section}>
        <h3>Выделенный объект</h3>
        {!selected && <span>Выберите объект на слайде</span>}
        {selected && <span>{selected.type === 'text' ? 'Текстовый блок' : 'Изображение'}</span>}
        {selectedText && <>
          <label>Шрифт</label>
          <select value={selectedText.fontFamily} onChange={event => updateSelectedText('fontFamily', event.target.value)}>
            <option>Arial</option><option>Georgia</option><option>Verdana</option><option>Tahoma</option><option>Times New Roman</option><option>Courier New</option>
          </select>
          <label>Размер текста</label>
          <input type="number" min="8" max="120" value={selectedText.fontSize} onChange={event => updateSelectedText('fontSize', event.target.value)} />
          <label>Цвет текста</label>
          <input type="color" value={selectedText.color} onChange={event => updateSelectedText('color', event.target.value)} />
        </>}
        {selected && <Button text="Снять выделение" onClick={() => onSelectionClear?.()} />}
      </div>
    </div>
  );
}

export { SlideProperties };
