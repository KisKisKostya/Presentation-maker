import { useRef } from 'react';
import type { Presentation } from '../types/presentation.js';
import { dispatch, setPreviewMode, undo, redo, canUndo, canRedo } from '../editor.js';
import { updatePresentationName, savePresentation } from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';
import { addImageObject } from '../functions/objects.js';
import { TextInput } from './TextInput.js';
import { Button } from './Button.js';
import styles from '../styles/Toolbar.module.css';

interface ToolbarProps { presentation: Presentation; }

function Toolbar({ presentation }: ToolbarProps) {
  const fileInput = useRef<HTMLInputElement>(null);

  const handleAddSlide = () => dispatch(addSlide, 'Новый слайд');
  const handleImageFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const src = String(reader.result);
      dispatch(model => {
        const slide = model.slides.find(s => s.id === model.activeSlideId);
        if (!slide) return model;
        const updated = addImageObject(slide, src, 100, 100, 300, 200);
        return { ...model, slides: model.slides.map(s => s.id === updated.id ? updated : s) };
      });
      event.target.value = '';
    };
    reader.readAsDataURL(file);
  };

  const downloadFile = (name: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = name; link.click();
    URL.revokeObjectURL(url);
  };

  const handleSave = () => downloadFile(`${presentation.name || 'presentation'}.json`, savePresentation(presentation), 'application/json');

  const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);
  const handlePdfExport = () => {
    const pages = presentation.slides.map(slide => {
      let background = 'background:#fff;';
      if (slide.background.type === 'solid') background = `background:${slide.background.color};`;
      if (slide.background.type === 'gradient') background = `background:linear-gradient(${slide.background.angle ?? 0}deg,${slide.background.colors.join(',')});`;
      if (slide.background.type === 'image') background = `background-image:url("${slide.background.src}");background-size:cover;background-position:center;`;
      const objects = slide.objects.map(object => {
        const style = `position:absolute;left:${object.x}px;top:${object.y}px;width:${object.width}px;height:${object.height}px;`;
        return object.type === 'text'
          ? `<div style="${style}font-family:${escapeHtml(object.fontFamily)};font-size:${object.fontSize}px;color:${object.color};white-space:pre-wrap;">${escapeHtml(object.content)}</div>`
          : `<img src="${escapeHtml(object.src)}" style="${style}object-fit:cover;" />`;
      }).join('');
      return `<section class="page" style="${background}">${objects}</section>`;
    }).join('');
    const popup = window.open('', '_blank');
    if (!popup) { alert('Разрешите всплывающие окна для экспорта PDF.'); return; }
    popup.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(presentation.name)}</title><style>*{box-sizing:border-box}body{margin:0}.page{width:800px;height:450px;position:relative;overflow:hidden;page-break-after:always;break-after:page}@page{size:landscape;margin:0}@media print{.page{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style></head><body>${pages}<script>window.onload=()=>window.print()<\/script></body></html>`);
    popup.document.close();
  };

  return (
    <div className={styles.toolbar}>
      <TextInput value={presentation.name} onChange={name => dispatch(updatePresentationName, name)} className={styles.nameInput} />
      <div className={styles.actions}>
        <Button text="+ Слайд" onClick={handleAddSlide} />
        <Button text="+ Картинка" onClick={() => fileInput.current?.click()} />
        <input ref={fileInput} type="file" accept="image/*" onChange={handleImageFile} style={{ display: 'none' }} />
        <Button text="Отменить" onClick={undo} />
        <Button text="Повторить" onClick={redo} />
        <Button text="Сохранить JSON" onClick={handleSave} />
        <Button text="Экспорт PDF" onClick={handlePdfExport} />
        <Button text="Предпросмотр" onClick={() => setPreviewMode(true)} />
      </div>
    </div>
  );
}

export { Toolbar };
