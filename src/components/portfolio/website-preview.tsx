import { useEffect, useRef } from "react";

type WebsitePreviewProps = {
  src: string;
  name: string;
  hostname: string;
};

export function WebsitePreview({ src, name, hostname }: WebsitePreviewProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const stopScroll = () => {
    if (frame.current) {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    }
  };

  const animateScroll = (target: number, duration: number) => {
    const el = viewport.current;
    if (!el) return;
    stopScroll();
    const start = el.scrollTop;
    const delta = target - start;
    if (Math.abs(delta) < 1) return;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / duration);
      el.scrollTop = start + delta * progress;
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        frame.current = 0;
      }
    };
    frame.current = requestAnimationFrame(tick);
  };

  const scrollToBottom = () => {
    const el = viewport.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    const duration = Math.min(14000, Math.max(4500, max * 9));
    animateScroll(max, duration);
  };

  const scrollToTop = () => {
    animateScroll(0, 650);
  };

  useEffect(() => stopScroll, []);

  return (
    <div className="real-preview" onMouseEnter={scrollToBottom} onMouseLeave={scrollToTop}>
      <div className="preview-browser-bar">
        <i />
        <i />
        <i />
        <span>{hostname}</span>
      </div>
      <div className="preview-scroll" ref={viewport}>
        <img src={src} alt={`${name} website preview`} />
      </div>
    </div>
  );
}
