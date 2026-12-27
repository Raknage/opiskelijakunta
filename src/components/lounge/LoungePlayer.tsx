import type { PDFDocumentLoadingTask, PDFDocumentProxy } from "pdfjs-dist";
import { useCallback, useEffect, useRef, useState } from "react";

import type { LoungeFitMode, LoungePlaylist, LoungeSlideItem } from "@/lib/lounge/types";

interface Props {
  initialPlaylist: LoungePlaylist;
  pollUrl: string;
}

interface PlaybackFrame {
  key: string;
  slide: LoungeSlideItem;
  pageNumber?: number | undefined;
  totalPages?: number | undefined;
}

type PdfJsModule = typeof import("pdfjs-dist");

let pdfJsPromise: Promise<PdfJsModule> | null = null;

async function loadPdfJs(): Promise<PdfJsModule> {
  if (!pdfJsPromise) {
    pdfJsPromise = Promise.all([
      import("pdfjs-dist"),
      import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    ]).then(([pdfjs, workerModule]) => {
      pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
      return pdfjs;
    });
  }
  return pdfJsPromise;
}

interface PdfCanvasViewProps {
  doc: PDFDocumentProxy;
  pageNumber: number;
  fit: LoungeFitMode;
  title: string;
}

function PdfCanvasView({ doc, pageNumber, fit, title }: PdfCanvasViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewportSize, setViewportSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      setViewportSize({ width: el.clientWidth, height: el.clientHeight });
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || viewportSize.width === 0 || viewportSize.height === 0) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function render() {
      try {
        const page = await doc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const scaleX = viewportSize.width / baseViewport.width;
        const scaleY = viewportSize.height / baseViewport.height;
        const cssScale = fit === "cover" ? Math.max(scaleX, scaleY) : Math.min(scaleX, scaleY);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const renderViewport = page.getViewport({ scale: cssScale * dpr });
        const displayWidth = Math.round(baseViewport.width * cssScale);
        const displayHeight = Math.round(baseViewport.height * cssScale);

        const targetCanvas = canvasRef.current;
        if (!targetCanvas || cancelled) return;

        targetCanvas.width = Math.max(1, Math.round(renderViewport.width));
        targetCanvas.height = Math.max(1, Math.round(renderViewport.height));
        targetCanvas.style.width = `${displayWidth}px`;
        targetCanvas.style.height = `${displayHeight}px`;

        const ctx = targetCanvas.getContext("2d");
        if (!ctx) return;

        const task = page.render({
          canvas: targetCanvas,
          canvasContext: ctx,
          viewport: renderViewport,
        });
        renderTask = task;
        await task.promise;
      } catch (error) {
        if (!cancelled) {
          console.warn(`[TUO Lounge] Failed to render PDF page ${pageNumber}:`, error);
        }
      }
    }

    void render();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [doc, pageNumber, fit, viewportSize.width, viewportSize.height]);

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center overflow-hidden">
      <canvas ref={canvasRef} aria-label={title} className="block max-h-none max-w-none" />
    </div>
  );
}

function StandbyScreen({ displayName, slug }: { displayName: string; slug: string }) {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const formatTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("fi-FI", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    };
    formatTime();
    const id = window.setInterval(formatTime, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 bg-neutral-950 p-12 text-center text-white select-none">
      <p className="text-sm font-semibold tracking-[0.25em] text-cyan-400 uppercase">
        Opiskelijakunta TUO
      </p>
      <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{displayName}</h1>
      {timeStr && <p className="font-mono text-6xl font-bold text-white/90">{timeStr}</p>}
      <p className="text-sm text-white/40">/lounge/{slug}</p>
    </div>
  );
}

export default function LoungePlayer({ initialPlaylist, pollUrl }: Props) {
  const [playlist, setPlaylist] = useState<LoungePlaylist>(initialPlaylist);
  const [frames, setFrames] = useState<PlaybackFrame[]>(() =>
    initialPlaylist.slides
      .filter((s) => s.mediaType === "image")
      .map((slide) => ({ key: slide.id, slide })),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cursorHidden, setCursorHidden] = useState(false);
  const [pdfDocs, setPdfDocs] = useState<Record<string, PDFDocumentProxy>>({});

  const pdfDocsRef = useRef<
    Record<string, { doc: PDFDocumentProxy; task: PDFDocumentLoadingTask }>
  >({});
  const playlistVersionRef = useRef(initialPlaylist.version);

  // Sync ref and cleanup PDF docs on unmount
  useEffect(() => {
    return () => {
      for (const entry of Object.values(pdfDocsRef.current)) {
        void entry.task.destroy();
      }
      pdfDocsRef.current = {};
    };
  }, []);

  // Build playback frames (expanding multi-page PDFs into individual frames)
  useEffect(() => {
    let cancelled = false;

    async function resolveFrames() {
      const slides = playlist.slides;
      const pdfSlides = slides.filter((s) => s.mediaType === "pdf");
      const nextEntries: Record<string, { doc: PDFDocumentProxy; task: PDFDocumentLoadingTask }> =
        {};

      if (pdfSlides.length > 0) {
        const pdfjs = await loadPdfJs();
        if (cancelled) return;

        await Promise.all(
          pdfSlides.map(async (slide) => {
            const existing = pdfDocsRef.current[slide.url];
            if (existing) {
              nextEntries[slide.url] = existing;
              return;
            }
            try {
              const loadingTask = pdfjs.getDocument({ url: slide.url });
              const doc = await loadingTask.promise;
              if (cancelled) {
                void loadingTask.destroy();
                return;
              }
              nextEntries[slide.url] = { doc, task: loadingTask };
            } catch (error) {
              console.warn(`[TUO Lounge] Failed to load PDF "${slide.url}":`, error);
            }
          }),
        );
      }

      if (cancelled) return;

      // Destroy PDF documents no longer referenced by the playlist
      for (const [url, oldEntry] of Object.entries(pdfDocsRef.current)) {
        if (!nextEntries[url]) {
          void oldEntry.task.destroy();
        }
      }
      pdfDocsRef.current = nextEntries;

      const nextDocs: Record<string, PDFDocumentProxy> = {};
      for (const [url, entry] of Object.entries(nextEntries)) {
        nextDocs[url] = entry.doc;
      }
      setPdfDocs(nextDocs);

      const expanded: PlaybackFrame[] = [];
      for (const slide of slides) {
        if (slide.mediaType === "pdf") {
          const doc = nextDocs[slide.url];
          if (!doc) continue;
          for (let page = 1; page <= doc.numPages; page++) {
            expanded.push({
              key: `${slide.id}:p${page}`,
              slide,
              pageNumber: page,
              totalPages: doc.numPages,
            });
          }
        } else {
          expanded.push({ key: slide.id, slide });
        }
      }

      setFrames(expanded);
      setActiveIndex((prev) => (expanded.length === 0 ? 0 : prev % expanded.length));
    }

    void resolveFrames();
    return () => {
      cancelled = true;
    };
  }, [playlist]);

  // Poll API for playlist updates without disrupting playback when unchanged
  const fetchPlaylist = useCallback(async () => {
    try {
      const response = await fetch(pollUrl, { cache: "no-store" });
      if (!response.ok) return;
      const incoming = (await response.json()) as LoungePlaylist;
      if (incoming && incoming.version && incoming.version !== playlistVersionRef.current) {
        playlistVersionRef.current = incoming.version;
        setPlaylist(incoming);
      }
    } catch {
      // Offline tolerance: keep cycling the currently loaded playlist
    }
  }, [pollUrl]);

  useEffect(() => {
    const intervalMs = Math.max(15, playlist.display.pollInterval) * 1000;
    const id = window.setInterval(() => {
      void fetchPlaylist();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [fetchPlaylist, playlist.display.pollInterval]);

  // Auto-advance timer (disabled when <= 1 frame or paused)
  const currentFrame = frames[activeIndex];
  const isSingleFrame = frames.length <= 1;

  useEffect(() => {
    if (isSingleFrame || paused || !currentFrame) return;

    const seconds = currentFrame.slide.duration ?? playlist.display.defaultDuration;
    const timer = window.setTimeout(
      () => {
        setActiveIndex((prev) => (prev + 1) % frames.length);
      },
      Math.max(3, seconds) * 1000,
    );

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    currentFrame,
    frames.length,
    isSingleFrame,
    paused,
    playlist.display.defaultDuration,
  ]);

  // Preload next image frame
  useEffect(() => {
    if (frames.length <= 1) return;
    const nextFrame = frames[(activeIndex + 1) % frames.length];
    if (nextFrame && nextFrame.slide.mediaType === "image") {
      const preload = new Image();
      preload.src = nextFrame.slide.url;
    }
  }, [activeIndex, frames]);

  // Hide mouse cursor after 3s idle
  useEffect(() => {
    let timeoutId: number | undefined;
    const reset = () => {
      setCursorHidden(false);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => setCursorHidden(true), 3000);
    };
    reset();
    window.addEventListener("mousemove", reset, { passive: true });
    window.addEventListener("mousedown", reset, { passive: true });
    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("mousedown", reset);
    };
  }, []);

  // Keep screen awake where supported
  useEffect(() => {
    let sentinel: WakeLockSentinel | null = null;

    const requestLock = async () => {
      if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
      try {
        sentinel = await navigator.wakeLock.request("screen");
      } catch {
        // Ignore unsupported or denied wake lock
      }
    };

    void requestLock();
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void requestLock();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      void sentinel?.release();
    };
  }, []);

  // Keyboard shortcuts for testing & kiosk control
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") {
        event.preventDefault();
        if (frames.length > 1) {
          setActiveIndex((prev) => (prev + 1) % frames.length);
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        if (frames.length > 1) {
          setActiveIndex((prev) => (prev - 1 + frames.length) % frames.length);
        }
      } else if (event.key === "p" || event.key === "P") {
        setPaused((prev) => !prev);
      } else if (event.key === "r" || event.key === "R") {
        void fetchPlaylist();
      } else if (event.key === "f" || event.key === "F") {
        if (document.fullscreenElement) {
          void document.exitFullscreen();
        } else {
          void document.documentElement.requestFullscreen().catch(() => undefined);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fetchPlaylist, frames.length]);

  const rootBg = currentFrame?.slide.background ?? playlist.display.background;
  const transition = playlist.display.transition;

  if (frames.length === 0) {
    return (
      <div className={`h-dvh w-dvw overflow-hidden ${cursorHidden ? "cursor-none" : ""}`}>
        <StandbyScreen displayName={playlist.display.name} slug={playlist.display.slug} />
      </div>
    );
  }

  return (
    <div
      className={`relative h-dvh w-dvw overflow-hidden select-none ${cursorHidden ? "cursor-none" : ""}`}
      style={{ backgroundColor: rootBg }}>
      {frames.map((frame, index) => {
        const isActive = index === activeIndex;
        const isPrev =
          frames.length > 1 && index === (activeIndex - 1 + frames.length) % frames.length;
        const isNext = frames.length > 1 && index === (activeIndex + 1) % frames.length;
        if (frames.length > 3 && !isActive && !isPrev && !isNext) {
          return null;
        }

        const fit = frame.slide.fit ?? playlist.display.fit;
        const bg = frame.slide.background ?? playlist.display.background;

        let transitionClasses = "opacity-0 pointer-events-none";
        if (transition === "none") {
          transitionClasses = isActive ? "opacity-100" : "hidden";
        } else if (transition === "slide") {
          transitionClasses = isActive
            ? "translate-x-0 opacity-100 transition-all duration-700 ease-in-out"
            : "translate-x-full opacity-0 pointer-events-none transition-all duration-700 ease-in-out";
        } else {
          transitionClasses = isActive
            ? "opacity-100 transition-opacity duration-700 ease-in-out"
            : "opacity-0 pointer-events-none transition-opacity duration-700 ease-in-out";
        }

        const pdfDoc = frame.slide.mediaType === "pdf" ? pdfDocs[frame.slide.url] : undefined;

        return (
          <div
            key={frame.key}
            aria-hidden={!isActive}
            className={`absolute inset-0 flex h-full w-full items-center justify-center ${transitionClasses}`}
            style={{ backgroundColor: bg }}>
            {frame.slide.mediaType === "pdf" && pdfDoc && frame.pageNumber ? (
              <PdfCanvasView
                doc={pdfDoc}
                pageNumber={frame.pageNumber}
                fit={fit}
                title={frame.slide.title}
              />
            ) : (
              <img
                src={frame.slide.url}
                alt={frame.slide.title}
                decoding="async"
                className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
              />
            )}
          </div>
        );
      })}

      {paused && (
        <div className="pointer-events-none fixed right-4 bottom-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold tracking-wider text-white/90 uppercase backdrop-blur-sm">
          Paused ({activeIndex + 1}/{frames.length})
        </div>
      )}
    </div>
  );
}
