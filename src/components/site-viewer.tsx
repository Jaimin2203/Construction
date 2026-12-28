"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Crosshair, Layers3, Minus, Plus, RotateCcw } from "lucide-react";

const buildings = [
  { x: -109, y: -72, w: 142, d: 98, h: 56 },
  { x: 40, y: -69, w: 92, d: 62, h: 28 },
  { x: 50, y: 41, w: 53, d: 42, h: 23 },
];

export function SiteViewer() {
  const [model, setModel] = useState(false);
  const [angle, setAngle] = useState(38);
  const [zoom, setZoom] = useState(1);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const element = frame.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => element.style.setProperty("--site-scroll", String(Math.min(scrollY / 720, 1)));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div ref={frame} className="site-viewer">
    <div className="survey-grid" aria-hidden="true"/>
    {model ? <div className="model-stage" aria-label="Interactive 3D model of a house and two sheds"
      onPointerDown={event => { drag.current = event.clientX; event.currentTarget.setPointerCapture(event.pointerId); }}
      onPointerMove={event => {
        if (drag.current === null) return;
        const delta = event.clientX - drag.current;
        drag.current = event.clientX;
        setAngle(current => current + delta * .55);
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <div className="model-world" style={{ "--angle": angle + "deg", "--zoom": zoom } as React.CSSProperties}>
        <div className="model-ground"/>
        {buildings.map(({ x, y, w, d, h }, index) => <div className="model-building" key={x}
          style={{ "--x": x + "px", "--y": y + "px", "--w": w + "px", "--d": d + "px", "--h": h + "px", "--order": index } as React.CSSProperties}>
          <i className="model-roof"/><i className="model-wall front"/><i className="model-wall back"/><i className="model-wall left"/><i className="model-wall right"/>
        </div>)}
        <div className="model-crane"><i/><b/><em/></div>
      </div>
    </div> : <div className="survey-markers" aria-hidden="true">
      <div className="survey-outline"/><span className="survey-point survey-point-a"><Crosshair size={13}/> FOUNDATION</span>
      <span className="survey-point survey-point-b"><Crosshair size={13}/> HOUSE FRAME</span>
    </div>}
    <div className="viewer-panel">
      <span><Layers3 size={15}/> SITE VISUALIZATION</span>
      <button type="button" className="viewer-toggle" onClick={() => setModel(!model)} aria-pressed={model}><Box size={16}/>{model ? "Aerial view" : "Explore 3D model"}</button>
      {model && <div className="viewer-controls">
        <button type="button" aria-label="Rotate model" onClick={() => setAngle(angle + 25)}><RotateCcw size={16}/></button>
        <button type="button" aria-label="Zoom out" onClick={() => setZoom(Math.max(.65, zoom - .15))}><Minus size={16}/></button>
        <button type="button" aria-label="Zoom in" onClick={() => setZoom(Math.min(1.65, zoom + .15))}><Plus size={16}/></button>
      </div>}
    </div>
  </div>;
}
