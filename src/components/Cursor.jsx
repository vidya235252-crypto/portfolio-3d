import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    setEnabled(true);

    let ringX = 0,
      ringY = 0,
      targetX = 0,
      targetY = 0;
    let raf;

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${targetX}px`;
        dotRef.current.style.top = `${targetY}px`;
      }
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = el && el.closest("a, button, [data-cursor-active]");
      setActive(!!interactive);
    }

    function loop() {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{
          width: active ? 4 : 8,
          height: active ? 4 : 8,
          background: active ? "#f0508a" : "#2dd4bf",
        }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          width: active ? 48 : 32,
          height: active ? 48 : 32,
          borderColor: active ? "rgba(240,80,138,0.6)" : "rgba(45,212,191,0.5)",
        }}
      />
    </>
  );
}
