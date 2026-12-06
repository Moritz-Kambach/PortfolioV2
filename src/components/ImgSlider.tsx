import { useRef, useState } from "react";
import "../CSS/ImgSlider.css";

/**
 * Normales Bild:      { src: "a.jpg" }
 * Vorher/Nachher:     { src: "nachher.jpg", before: "vorher.jpg" }
 *
 * `src` ist immer das "Nachher"-Bild (wird auch als Miniatur genutzt).
 */
type Img = {
  src: string;
  alt?: string;
  before?: string;
  beforeLabel?: string;
  afterLabel?: string;
};

type Props = {
  images: Img[];
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- Vorher/Nachher-Vergleich ---------- */
type CompareProps = {
  before: string;
  after: string;
  alt: string;
  beforeLabel: string;
  afterLabel: string;
  focusable: boolean;
};

function BeforeAfter({
  before,
  after,
  alt,
  beforeLabel,
  afterLabel,
  focusable,
}: CompareProps) {
  const [pos, setPos] = useState(50); // Prozent von links
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    e.stopPropagation();
    setFromClientX(e.clientX);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Pfeiltasten bewegen den Regler – nicht das Bild im Slider
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      setPos((p) => Math.min(100, p + step));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      setPos((p) => Math.max(0, p - step));
    } else if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      setPos(0);
    } else if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      setPos(100);
    }
  };

  return (
    <div
      ref={ref}
      className="compare"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Nachher: Basis */}
      <img src={after} alt={alt} draggable={false} />

      {/* Vorher: liegt darüber, rechts abgeschnitten */}
      <img
        className="compareBefore"
        src={before}
        alt=""
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />

      <span className="compareLabel compareLabelBefore">{beforeLabel}</span>
      <span className="compareLabel compareLabelAfter">{afterLabel}</span>

      <div
        className="compareHandle"
        style={{ left: `${pos}%` }}
        role="slider"
        tabIndex={focusable ? 0 : -1}
        aria-label="Vorher-Nachher-Regler"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
      >
        <span className="compareKnob" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18">
            <path
              d="M9 6l-6 6 6 6M15 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}

/* ---------- Slider ---------- */
export default function ImgSlider({ images, className = "" }: Props) {
  const [index, setIndex] = useState(0);
  const [dragX] = useState(0);

  const last = images.length - 1;
  const clamp = (i: number) => Math.max(0, Math.min(last, i));

  /* ---------- Tastatur ---------- */
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setIndex(clamp(index + 1));
    if (e.key === "ArrowLeft") setIndex(clamp(index - 1));
  };

  return (
    <div className={`imgSlider ${className}`}>
      {/* Hauptansicht */}
      <div
        className={`sliderViewport`}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Bildergalerie"
      >
        <div
          className="sliderTrack"
          style={{
            transform: `translate3d(calc(${-index * 100}% + ${dragX}px), 0, 0)`,
          }}
        >
          {images.map((img, i) => (
            <div
              className="sliderSlide"
              key={img.src}
              aria-hidden={i !== index}
            >
              {img.before ? (
                <BeforeAfter
                  before={img.before}
                  after={img.src}
                  alt={img.alt ?? `Bild ${i + 1}`}
                  beforeLabel={img.beforeLabel ?? "Vorher"}
                  afterLabel={img.afterLabel ?? "Nachher"}
                  focusable={i === index}
                />
              ) : (
                <img
                  src={img.src}
                  alt={img.alt ?? `Bild ${i + 1}`}
                  draggable={false}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Miniaturen */}
      <div className="sliderThumbs">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className={`sliderThumb ${i === index ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Bild ${i + 1} anzeigen${
              img.before ? " (Vorher/Nachher)" : ""
            }`}
            aria-current={i === index}
          >
            <img src={img.src} alt="" draggable={false} />
          </button>
        ))}
      </div>

      {/* Anzeige 01 / 03 */}
      <p className="sliderCounter" aria-live="polite">
        {pad(index + 1)} / {pad(images.length)}
      </p>
    </div>
  );
}
