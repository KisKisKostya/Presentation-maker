import type { CSSProperties, MouseEvent } from 'react';
import type { SlideObject as SlideObjectType } from '../types/objects.js';

interface SlideObjectProps {
  object: SlideObjectType;
  selected?: boolean;
  onSelect?: (objectId: string, multiSelect: boolean) => void;
}

function SlideObject({ object, selected = false, onSelect }: SlideObjectProps) {
  const commonStyles: CSSProperties = {
    position: 'absolute',
    left: `${object.x}px`,
    top: `${object.y}px`,
    width: `${object.width}px`,
    height: `${object.height}px`,
    outline: selected ? '2px solid #2563eb' : 'none',
    outlineOffset: selected ? '1px' : undefined,
    cursor: onSelect ? 'pointer' : undefined,
    boxSizing: 'border-box',
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (!onSelect) return;
    event.stopPropagation();
    onSelect(object.id, event.shiftKey);
  };

  if (object.type === 'text') {
    return (
      <div
        style={{
          ...commonStyles,
          fontFamily: object.fontFamily,
          fontSize: `${object.fontSize}px`,
          color: object.color,
          whiteSpace: 'pre-wrap',
        }}
        onClick={handleClick}
      >
        {object.content}
      </div>
    );
  }

  if (object.type === 'image') {
    return (
      <img
        src={object.src}
        alt=''
        draggable={false}
        style={{
          ...commonStyles,
          objectFit: 'cover',
        }}
        onClick={handleClick}
      />
    );
  }

  return null;
}

export { SlideObject };
