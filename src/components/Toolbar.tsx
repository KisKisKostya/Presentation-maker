import type { Presentation } from '../types/presentation.js';
import { dispatch, setPreviewMode } from '../editor.js';
import { updatePresentationName, savePresentation } from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';
import { addImageObject } from '../functions/objects.js'; // ← Импорт функции для картинок
import { TextInput } from './TextInput.js';
import { Button } from './Button.js';
import styles from '../styles/Toolbar.module.css';

interface ToolbarProps {
  presentation: Presentation;
}

function Toolbar({ presentation }: ToolbarProps) {
  const handleNameChange = (name: string) => {
    dispatch(updatePresentationName, name);
  };

  const handleAddSlide = () => {
    dispatch(addSlide, 'Новый слайд');
  };

  // Добавление изображения на активный слайд
  const handleAddImage = () => {
    const url = prompt('Введите URL изображения (например, https://picsum.photos/300/200):');
    if (!url) return;

    dispatch((presentation, params) => {
      // Находим активный слайд
      const activeSlide = presentation.slides.find(s => s.id === presentation.activeSlideId);
      if (!activeSlide) return presentation;
      
      // Параметры: url, x, y, width, height
      const updatedSlide = addImageObject(activeSlide, params[0], 100, 100, 300, 200);
      
      // Возвращаем обновленную презентацию
      return {
        ...presentation,
        slides: presentation.slides.map(s => s.id === updatedSlide.id ? updatedSlide : s)
      };
    }, [url]);
  };

  const handleSave = () => {
    const json = savePresentation(presentation);
    alert('Презентация сохранена в JSON (см. консоль)');
    console.log(json);
  };

  const handlePreview = () => {
    setPreviewMode(true);
  };

  return (
    <div className={styles.toolbar}>
      <TextInput 
        value={presentation.name} 
        onChange={handleNameChange}
        className={styles.nameInput}
      />
      <div className={styles.actions}>
        <Button text="+ Слайд" onClick={handleAddSlide} />
        <Button text="+ Картинка" onClick={handleAddImage} /> {/* ← Новая кнопка */}
        <Button text="Сохранить" onClick={handleSave} />
        <Button text="Предпросмотр" onClick={handlePreview} />
      </div>
    </div>
  );
}

export { Toolbar };