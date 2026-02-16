
import React, { useRef, useEffect, useState } from 'react';

interface WhiteboardProps {
  onSync: (stroke: any) => void;
  remoteData: any[];
}

const Whiteboard: React.FC<WhiteboardProps> = ({ onSync, remoteData }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#6366f1');
  const [width, setWidth] = useState(3);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvas.parentElement?.clientWidth || 800;
    canvas.height = canvas.parentElement?.clientHeight || 600;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctxRef.current = ctx;
    }
  }, []);

  // Sync Remote Data
  useEffect(() => {
    if (remoteData.length > 0) {
      const lastStroke = remoteData[remoteData.length - 1];
      drawStroke(lastStroke, false);
    }
  }, [remoteData]);

  const drawStroke = (stroke: any, sync = true) => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    const { points, color, width } = stroke;
    if (points.length < 2) return;

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();

    if (sync) onSync(stroke);
  };

  const currentPoints = useRef<{ x: number, y: number }[]>([]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    let x, y;
    if ('clientX' in e) {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    }
    
    currentPoints.current = [{ x, y }];
    ctxRef.current?.beginPath();
    ctxRef.current?.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !ctxRef.current) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    let x, y;
    if ('clientX' in e) {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    } else {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    }

    ctxRef.current.strokeStyle = color;
    ctxRef.current.lineWidth = width;
    ctxRef.current.lineTo(x, y);
    ctxRef.current.stroke();
    currentPoints.current.push({ x, y });
  };

  const stopDrawing = () => {
    if (isDrawing) {
      drawStroke({ points: currentPoints.current, color, width }, true);
      setIsDrawing(false);
      currentPoints.current = [];
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !ctxRef.current) return;
    ctxRef.current.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="h-full flex flex-col glass rounded-3xl overflow-hidden shadow-2xl relative">
      <div className="p-3 bg-slate-900 flex justify-between items-center border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {['#6366f1', '#f43f5e', '#10b981', '#f59e0b', '#ffffff'].map(c => (
              <button 
                key={c} 
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded-full border-2 ${color === c ? 'border-indigo-400 scale-125' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
          <div className="w-px h-6 bg-slate-800"></div>
          <input 
            type="range" min="1" max="15" value={width} 
            onChange={(e) => setWidth(parseInt(e.target.value))} 
            className="w-24 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>
        <button 
          onClick={clearCanvas}
          className="text-slate-400 hover:text-white text-xs font-bold uppercase tracking-widest bg-slate-800 px-3 py-1.5 rounded-lg transition-colors"
        >
          Clear Board
        </button>
      </div>
      
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        className="flex-1 bg-slate-900 cursor-crosshair touch-none"
      />
    </div>
  );
};

export default Whiteboard;
