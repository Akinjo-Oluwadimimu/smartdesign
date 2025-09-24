import { Stage, Layer, Rect, Text } from 'react-konva';
import { useState } from 'react';

export default function CanvasArea() {
  const [objects, setObjects] = useState([
    { id: '1', type: 'text', text: 'Hello world', x: 100, y: 100, fontSize: 30 },
    { id: '2', type: 'rect', x: 200, y: 200, width: 100, height: 100, fill: 'green' }
  ]);

  const renderObject = (obj) => {
    switch (obj.type) {
      case 'text':
        return <Text key={obj.id} {...obj} draggable />;
      case 'rect':
        return <Rect key={obj.id} {...obj} draggable />;
      default:
        return null;
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center">
      <div className="bg-white shadow-lg" style={{ width: 1080, height: 1080 }}>
        <Stage width={1080} height={1080}>
          <Layer>
            {objects.map(obj => renderObject(obj))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
