import type { CSSProperties, MouseEvent } from 'react';
import type { SlideObject as SlideObjectType } from '../types/objects.js';

interface SlideObjectProps {
  object: SlideObjectType;
  selected?: boolean;
  onSelect?: (objectId: string, multiSelect: boolean) => void;
  onMove?: (id: string, x: number, y: number) => void;
  onResize?: (id: string, width: number, height: number) => void;
}

function SlideObject({ object, selected = false, onSelect, onMove, onResize }: SlideObjectProps) {
  const commonStyles: CSSProperties = {
    position: 'absolute', left: object.x, top: object.y, width: object.width, height: object.height,
    outline: selected ? '2px solid #2563eb' : 'none', outlineOffset: '1px',
    cursor: selected ? 'move' : 'pointer', boxSizing: 'border-box',
  };

  const startInteraction = (event: MouseEvent<HTMLElement>, resizing: boolean) => {
    if (!onSelect) return;
    event.preventDefault();
    event.stopPropagation();
    onSelect(object.id, event.shiftKey);
    const startX = event.clientX;
    const startY = event.clientY;
    const initialX = object.x;
    const initialY = object.y;
    const initialWidth = object.width;
    const initialHeight = object.height;
    const onMouseUp = (upEvent: globalThis.MouseEvent) => {
      const dx = upEvent.clientX - startX;
      const dy = upEvent.clientY - startY;
      if (resizing) onResize?.(object.id, Math.max(30, initialWidth + dx), Math.max(24, initialHeight + dy));
      else onMove?.(object.id, Math.max(0, Math.min(800 - object.width, initialX + dx)), Math.max(0, Math.min(450 - object.height, initialY + dy)));
      document.removeEventListener('mouseup', onMouseUp);
    };
    document.addEventListener('mouseup', onMouseUp);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    onSelect?.(object.id, event.shiftKey);
  };

  const resizeHandle = selected ? (
    <span
      onMouseDown={event => startInteraction(event as unknown as MouseEvent<HTMLElement>, true)}
      style={{ position: 'absolute', right: -5, bottom: -5, width: 10, height: 10, borderRadius: 2, background: '#2563eb', border: '1px solid white', cursor: 'nwse-resize' }}
    />
  ) : null;

  if (object.type === 'text') {
    return (
      <div
        style={{ ...commonStyles, fontFamily: object.fontFamily, fontSize: object.fontSize, color: object.color, whiteSpace: 'pre-wrap' }}
        onMouseDown={event => startInteraction(event, false)}
        onClick={handleClick}
      >
        {object.content}{resizeHandle}
      </div>
    );
  }

  return (
    <div
      style={{ ...commonStyles, overflow: 'visible' }}
      onMouseDown={event => startInteraction(event, false)}
      onClick={handleClick}
    >
      <img src={object.src} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
      {resizeHandle}
    </div>
  );
}

export { SlideObject };
