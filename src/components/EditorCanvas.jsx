import React, { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect, Text, Image as KonvaImage, Group, Transformer, Line } from "react-konva";
import useImage from "use-image";
import { Circle, Square, Undo, Redo, Image as ImageIcon, Type, Upload, Lock, Unlock } from "lucide-react";
import { HexColorPicker } from "react-colorful";
import { v4 as uuidv4 } from "uuid";

const ELEMENT_TYPE = {
  RECT: "rect",
  CIRCLE: "circle",
  TEXT: "text",
  IMAGE: "image",
};

const usePersistentState = (key, defaultValue) => {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
};

const ImageElement = ({ src, ...props }) => {
  const [image] = useImage(src);
  return <KonvaImage image={image} {...props} />;
};

export default function EditorCanvas() {
  const [elements, setElements] = usePersistentState("canvas-elements", []);
  const [selectedId, setSelectedId] = useState(null);
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [fontSize, setFontSize] = useState(20);
  const [fontFamily, setFontFamily] = useState("Arial");
  const [color, setColor] = useState("#000");
  const [colorHistory, setColorHistory] = useState([]);
  const stageRef = useRef(null);
  const layerRef = useRef(null);
  const trRef = useRef(null);
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0 });
  const [guides, setGuides] = useState([]);

  const addElement = (type) => {
    const id = uuidv4();
    const commonProps = { x: 100, y: 100, id, draggable: true, locked: false };
    let newElement;

    switch (type) {
      case ELEMENT_TYPE.RECT:
        newElement = { ...commonProps, type, width: 100, height: 100, fill: color };
        break;
      case ELEMENT_TYPE.CIRCLE:
        newElement = { ...commonProps, type, radius: 50, fill: color };
        break;
      case ELEMENT_TYPE.TEXT:
        newElement = { ...commonProps, type, text: "Edit me", fontSize, fontFamily, fill: color };
        break;
      default:
        return;
    }

    updateHistory([...elements, newElement]);
    setElements((prev) => [...prev, newElement]);
    setColorHistory((prev) => [color, ...new Set(prev)].slice(0, 5));
  };

  const updateHistory = (newElements) => {
    setHistory([...history, elements]);
    setRedoStack([]);
  };

  const undo = () => {
    const prev = history.pop();
    if (prev) {
      setRedoStack([elements, ...redoStack]);
      setElements(prev);
      setHistory([...history]);
    }
  };

  const redo = () => {
    const next = redoStack.shift();
    if (next) {
      setHistory([...history, elements]);
      setElements(next);
      setRedoStack([...redoStack]);
    }
  };

  const updateElement = (id, updates) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const id = uuidv4();
      const image = {
        id,
        type: ELEMENT_TYPE.IMAGE,
        x: 100,
        y: 100,
        draggable: true,
        src: reader.result,
        locked: false,
      };
      updateHistory([...elements, image]);
      setElements((prev) => [...prev, image]);
    };
    reader.readAsDataURL(file);
  };

  const toggleLock = () => {
    if (!selectedId) return;
    setElements((prev) =>
      prev.map((el) =>
        el.id === selectedId ? { ...el, locked: !el.locked } : el
      )
    );
  };

  const handleContextMenu = (e) => {
    e.evt.preventDefault();
    const stage = stageRef.current.getStage();
    const pointerPosition = stage.getPointerPosition();
    setContextMenu({ visible: true, x: pointerPosition.x, y: pointerPosition.y });
  };

  const handleClick = () => {
    if (contextMenu.visible) setContextMenu({ ...contextMenu, visible: false });
  };

  useEffect(() => {
    const stage = stageRef.current;
    const selected = elements.find((el) => el.id === selectedId);
    if (trRef.current && selected) {
      const shape = stage.findOne(`#${selectedId}`);
      trRef.current.nodes([shape]);
      trRef.current.getLayer().batchDraw();
    }
  }, [selectedId]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 items-center p-2 border-b">
        <button onClick={() => addElement(ELEMENT_TYPE.RECT)}><Square size={18} /></button>
        <button onClick={() => addElement(ELEMENT_TYPE.CIRCLE)}><Circle size={18} /></button>
        <button onClick={() => addElement(ELEMENT_TYPE.TEXT)}><Type size={18} /></button>
        <label className="cursor-pointer">
          <Upload size={18} />
          <input type="file" onChange={handleFileChange} className="hidden" />
        </label>
        <button onClick={undo}><Undo size={18} /></button>
        <button onClick={redo}><Redo size={18} /></button>
        <button onClick={toggleLock}>{elements.find(el => el.id === selectedId)?.locked ? <Unlock size={18} /> : <Lock size={18} />}</button>
        <div className="flex items-center gap-1">
          <span>Font size:</span>
          <input type="number" value={fontSize} onChange={(e) => setFontSize(+e.target.value)} className="w-16" />
        </div>
        <div className="flex items-center gap-1">
          <span>Font family:</span>
          <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
          </select>
        </div>
        <HexColorPicker color={color} onChange={setColor} />
        <div className="flex gap-1">{colorHistory.map((c, i) => (
          <button key={i} style={{ backgroundColor: c }} onClick={() => setColor(c)} className="w-6 h-6 rounded-full border"></button>
        ))}</div>
      </div>

      <div className="relative" onClick={handleClick} onContextMenu={handleContextMenu}>
        {contextMenu.visible && (
          <ul className="absolute bg-white shadow-md rounded p-2 z-10" style={{ top: contextMenu.y, left: contextMenu.x }}>
            <li className="hover:bg-gray-100 px-2 py-1 cursor-pointer" onClick={() => console.log("Context menu action")}>Custom Action</li>
          </ul>
        )}

        <Stage
          ref={stageRef}
          width={window.innerWidth}
          height={600}
          className="border"
          onMouseDown={handleClick}
        >
          <Layer ref={layerRef}>
            {elements.map((el) => {
              if (el.type === ELEMENT_TYPE.RECT)
                return <Rect key={el.id} {...el} onClick={() => setSelectedId(el.id)} />;
              if (el.type === ELEMENT_TYPE.CIRCLE)
                return <Circle key={el.id} {...el} onClick={() => setSelectedId(el.id)} />;
              if (el.type === ELEMENT_TYPE.TEXT)
                return <Text key={el.id} {...el} fontSize={fontSize} fontFamily={fontFamily} fill={color} onClick={() => setSelectedId(el.id)} />;
              if (el.type === ELEMENT_TYPE.IMAGE)
                return <ImageElement key={el.id} {...el} onClick={() => setSelectedId(el.id)} />;
              return null;
            })}
            <Transformer ref={trRef} />
            {guides.map((line, idx) => <Line key={idx} points={line.points} stroke="red" strokeWidth={1} dash={[4, 4]} />)}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
