import type { CSSProperties } from 'react';
import type { SlideObject as SlideObjectType } from '../types/objects.js';

interface SlideObjectProps {
  object: SlideObjectType;
}

function SlideObject({ object }: SlideObjectProps) {
  const commonStyles: CSSProperties = {
    position: 'absolute',
    left: `${object.x}px`,
    top: `${object.y}px`,
    width: `${object.width}px`,
    height: `${object.height}px`,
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
        style={{
          ...commonStyles,
          objectFit: 'cover',
        }}
      />
    );
  }

  return null;
}

export { SlideObject };