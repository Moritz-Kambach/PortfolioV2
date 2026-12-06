import { useEffect, useRef, useState, type ReactNode } from "react";
import "../CSS/LoadingScreen.css";

type LoadingScreenProps = {
  /** Initialen im Icon, z. B. "DN". Wird ignoriert, wenn du `logo` übergibst. */
  initials?: string;
  /** Optional: dein eigenes Logo oder SVG statt der Initialen */
  logo?: ReactNode;
  /** Mindestdauer pro Ladeschritt in ms, damit es nicht durchrauscht, wenn alles gecacht ist */
  stepDelay?: number;
};

type Phase = "loading" | "leaving" | "done";

const BAR_DELAY = 900; // Leiste ist ab ca. 0,9 s sichtbar, erst dann beginnt das Füllen
const IMAGE_TIMEOUT = 8000; // Sicherheitsnetz: so lange warten wir maximal auf Bilder
const FADE_MS = 800; // muss zur Dauer des Ausblendens in loading.css passen

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

function pageLoaded(): Promise<void> {
  return new Promise((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });
}

/** Wartet auf alle Bilder im DOM. Bilder mit loading="lazy" werden übersprungen. */
function imagesLoaded(): Promise<void> {
  const pending = Array.from(document.images).filter(
    (img) => !img.complete && img.loading !== "lazy",
  );
  const all = Promise.all(
    pending.map(
      (img) =>
        new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        }),
    ),
  ).then(() => undefined);

  return Promise.race([all, wait(IMAGE_TIMEOUT)]);
}

export function LoadingScreen({
  initials = "DN",
  logo,
  stepDelay = 600,
}: LoadingScreenProps) {
  const [phase, setPhase] = useState<Phase>("loading");
  const barRef = useRef<HTMLSpanElement>(null);

  // Ladeschritte: 25 % → 60 % → 90 % → 100 %
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let cancelled = false;
    const setProgress = (value: number) => {
      bar.style.transform = `scaleX(${value})`;
    };

    (async () => {
      await wait(BAR_DELAY);
      if (cancelled) return;
      setProgress(0.25); // Start

      await Promise.all([document.fonts.ready, wait(stepDelay)]);
      if (cancelled) return;
      setProgress(0.6); // Schriften geladen

      await Promise.all([pageLoaded(), wait(stepDelay)]);
      if (cancelled) return;
      setProgress(0.9); // Seite geladen

      await Promise.all([imagesLoaded(), wait(stepDelay)]);
      if (cancelled) return;
      setProgress(1); // Bilder geladen

      await wait(500);
      if (!cancelled) setPhase("leaving");
    })();

    return () => {
      cancelled = true;
    };
  }, [stepDelay]);

  // Nach dem Ausblenden komplett aus dem DOM entfernen
  useEffect(() => {
    if (phase !== "leaving") return;
    const id = window.setTimeout(() => setPhase("done"), FADE_MS);
    return () => clearTimeout(id);
  }, [phase]);

  // Scrollen sperren, solange der Screen sichtbar ist
  useEffect(() => {
    if (phase === "done") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      id="starterCard"
      className={`loader ${phase === "leaving" ? "leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Seite wird geladen"
    >
      <div className="loaderInner" aria-hidden="true">
        <div className="loaderIcon">{logo ?? <span>{initials}</span>}</div>
        <div className="loaderBar">
          <span ref={barRef} />
        </div>
      </div>
    </div>
  );
}
