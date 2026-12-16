import { useEffect, useRef } from "react";
import photo from "@/assets/listening-nostalgia.png.asset.json";
import record from "@/assets/nostalgia-record.png.asset.json";
import arm from "@/assets/nostalgia-arm.png.asset.json";
import armClear from "@/assets/nostalgia-arm-clear.png.asset.json";
import { useRadioPlayer } from "@/components/radio-context";
import { useDeviceMotion } from "@/hooks/use-device-motion";
import { DiscoDisplay, DiscoPlayButton } from "./disco-controls";

// One photographic coordinate plane keeps every cutout and control registered.
export function DiscoScene() {
  const { state } = useRadioPlayer();
  const { phase, spinning, needleDown } = useDeviceMotion("disco", state === "playing");
  const surface = useRef<HTMLDivElement>(null);
  const coordinates = useRef<HTMLDivElement>(null);
  const rotating = useRef<HTMLImageElement>(null);
  const rotatingLabel = useRef<HTMLDivElement>(null);
  const speed = useRef(0);
  const angle = useRef(0);
  useEffect(() => {
    const element = surface.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry && coordinates.current) {
        const { width, height } = entry.contentRect;
        const footerHeight = element.closest(".disco-room")?.querySelector(".room-controls")?.getBoundingClientRect().height ?? 66;
        const scale = Math.max(width / 1365, (height + footerHeight) / 768);
        const offsetX = (width - 1365 * scale) / 2;
        const offsetY = Math.max(height - 768 * scale, (height - 768 * scale) / 2 - 24);
        coordinates.current.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    const tick = (time: number) => {
      const delta = previous ? Math.min((time - previous) / 1000, .05) : 0;
      previous = time;
      const target = spinning && !reduced.matches ? 200 : 0;
      speed.current += (target - speed.current) * (1 - Math.exp(-4 * delta));
      if (reduced.matches) speed.current = 0;
      angle.current = (angle.current + speed.current * delta) % 360;
      if (rotating.current) rotating.current.style.transform = `rotate(${angle.current}deg)`;
      if (rotatingLabel.current) rotatingLabel.current.style.transform = `rotate(${angle.current}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spinning]);
  return <div className="photo-surface" ref={surface} data-scene-ready="true" data-phase={phase} data-spinning={spinning} data-needle-down={needleDown}>
    <div className="photo-coordinates" ref={coordinates}>
      <img className="photo-original" src={photo.url} alt="Vitrola e Walkman da Rádio Satélite Perdido sobre mesa de madeira, com luminária, plantas e o disco Rio do Duran Duran" fetchPriority="high" />
      <img className="photo-arm-clear" src={armClear.url} alt="" aria-hidden="true" />
      <div className="photo-record-plane" aria-hidden="true"><img ref={rotating} src={record.url} alt="" /></div>
      <div className="photo-record-label" ref={rotatingLabel} aria-hidden="true"><img src={photo.url} alt="" /></div>
      <img className={`photo-arm ${needleDown ? "needle-down" : "needle-up"}`} src={arm.url} alt="" aria-hidden="true" />
      <div className="photo-display"><DiscoDisplay /></div>
      <div className="photo-play"><DiscoPlayButton physical /></div>
      <div className="photo-walkman-display"><DiscoDisplay walkman /></div>
    </div>
    <div className="room-mobile-display"><DiscoDisplay /></div>
  </div>;
}
