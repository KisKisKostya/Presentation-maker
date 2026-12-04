import type { Slide } from '../types/slide.js';
import { dispatch } from '../editor.js';
import { setSlideBackgroundColor, setSlideBackgroundImage, clearSlideBackground } from '../functions/slide.js';
import { addTextObject } from '../functions/objects.js'; // ← ПРАВИЛЬНЫЙ ИМПОРТ
import { TextInput } from './TextInput.js';
import { Button } from './Button.js';
import styles from '../styles/SlideProperties.module.css';

interface SlidePropertiesProps {
  slide: Slide;
}

function SlideProperties({ slide }: SlidePropertiesProps) {
  const modifySlide = (modifier: (s: Slide, params: any) => Slide, params?: any) => {
    dispatch((presentation, p) => {
      const activeSlide = presentation.slides.find(s => s.id === presentation.activeSlideId);
      if (!activeSlide) return presentation;
      
      const updatedSlide = modifier(activeSlide, p);
      
      return {
        ...presentation,
        slides: presentation.slides.map(s => s.id === updatedSlide.id ? updatedSlide : s)
      };
    }, params);
  };

  const handleBgColor = (color: string) => {
    modifySlide(setSlideBackgroundColor, color);
  };

  const handleBgImage = () => {
    const url = prompt('Введите URL изображения для фона:');
    if (url) {
      modifySlide(setSlideBackgroundImage, url);
    }
  };

  const handleClearBg = () => {
    modifySlide(clearSlideBackground);
  };

  const handleAddText = () => {
    // Параметры для addTextObject (content, x, y, width, height, fontFamily, fontSize, fontColor)
    const params = ['Новый текст', 50, 50, 200, 50, 'Arial', 24, '#000000'];
    modifySlide((s, p) => addTextObject(s, p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7]), params);
  };

  return (
    <div className={styles.properties}>
      <h3>Свойства слайда</h3>
      
      <div className={styles.section}>
        <label>Цвет фона: </label>
        <TextInput 
          type="color" 
          value={slide.background.type === 'solid' ? slide.background.color : '#ffffff'} 
          onChange={handleBgColor} 
        />
      </div>

      <div className={styles.section}>
        <Button text="Фон-картинка" onClick={handleBgImage} />
        <Button text="Убрать фон" onClick={handleClearBg} />
      </div>

      <div className={styles.section}>
        <Button text="+ Текст" onClick={handleAddText} />
      </div>
    </div>
  );
}

export { SlideProperties };