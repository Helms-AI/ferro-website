import { useState } from "react";
import type { ProjectScreenshot } from "../types/ecosystem";

export interface ScreenshotGalleryProps {
  readonly screenshots: readonly ProjectScreenshot[];
  readonly fallbackArtwork?: string;
  readonly fallbackAlt: string;
}

export function ScreenshotGallery({
  screenshots,
  fallbackArtwork,
  fallbackAlt
}: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (screenshots.length === 0) {
    if (!fallbackArtwork) return null;
    return (
      <div className="gallery-stage">
        <div className="gallery-frame">
          <img src={fallbackArtwork} alt={fallbackAlt} loading="lazy" />
        </div>
      </div>
    );
  }

  const safeIndex = activeIndex < screenshots.length ? activeIndex : 0;
  const active = screenshots[safeIndex];
  if (!active) return null;

  return (
    <div className="gallery-stage">
      <div className="gallery-frame">
        <img src={active.src} alt={active.alt} loading="lazy" />
      </div>
      <div className="gallery-controls">
        <span className="gallery-caption">{active.caption}</span>
        {screenshots.length > 1 && (
          <div className="gallery-tabs" role="group" aria-label="Screenshots">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                className="tab-btn"
                aria-pressed={idx === safeIndex}
                onClick={() => setActiveIndex(idx)}
              >
                View {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
