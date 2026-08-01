import { useCallback, useEffect, useRef, useState } from "react";
import { X, Play, Gamepad2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const BEST_KEY = "andrey.bitrunner.best";

interface Obstacle {
  x: number;
  w: number;
  h: number;
  kind: "bug" | "commit";
}

export function MiniGame({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [over, setOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const jumpRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const stored = Number(window.localStorage.getItem(BEST_KEY) ?? 0);
    if (!Number.isNaN(stored)) setBest(stored);
  }, []);

  useEffect(() => {
    if (open) closeBtnRef.current?.focus();
    else {
      setRunning(false);
      setOver(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault();
        jumpRef.current = true;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const start = useCallback(() => {
    setScore(0);
    setOver(false);
    setRunning(true);
  }, []);

  useEffect(() => {
    if (!running) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const groundY = H - 34;
    let py = groundY;
    let vy = 0;
    let speed = 4.2;
    let localScore = 0;
    let spawn = 60;
    let raf = 0;
    let stopped = false;
    const obstacles: Obstacle[] = [];

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue("--accent").trim() || "#7CFF9E";
    const fg = css.getPropertyValue("--foreground").trim() || "#fff";
    const dim = css.getPropertyValue("--muted-foreground").trim() || "#888";

    const loop = () => {
      if (stopped) return;
      ctx.clearRect(0, 0, W, H);

      // ground
      ctx.strokeStyle = dim;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.moveTo(0, groundY + 12);
      ctx.lineTo(W, groundY + 12);
      ctx.stroke();
      ctx.globalAlpha = 1;

      // player physics
      if (jumpRef.current && py >= groundY) {
        vy = -9.4;
        jumpRef.current = false;
      }
      vy += 0.46;
      py = Math.min(groundY, py + vy);

      // player
      ctx.fillStyle = accent;
      ctx.fillRect(30, py - 18, 18, 18);
      ctx.fillStyle = fg;
      ctx.fillRect(35, py - 13, 3, 3);

      // spawn
      spawn -= 1;
      if (spawn <= 0) {
        const commit = Math.random() < 0.3;
        obstacles.push({
          x: W + 20,
          w: commit ? 12 : 14 + Math.random() * 12,
          h: commit ? 12 : 16 + Math.random() * 16,
          kind: commit ? "commit" : "bug",
        });
        spawn = 55 + Math.random() * 55;
      }

      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i]!;
        o.x -= speed;
        const oy = o.kind === "commit" ? groundY - 58 : groundY - o.h;
        if (o.kind === "commit") {
          ctx.strokeStyle = accent;
          ctx.beginPath();
          ctx.arc(o.x + 6, oy + 6, 6, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = dim;
          ctx.fillRect(o.x, oy, o.w, o.h);
        }

        const hit =
          30 < o.x + o.w && 30 + 18 > o.x && py - 18 < oy + (o.kind === "commit" ? 12 : o.h) && py > oy;

        if (hit) {
          if (o.kind === "commit") {
            localScore += 25;
            obstacles.splice(i, 1);
            continue;
          }
          stopped = true;
          setRunning(false);
          setOver(true);
          setScore(Math.floor(localScore));
          setBest((prevBest) => {
            const nb = Math.max(prevBest, Math.floor(localScore));
            window.localStorage.setItem(BEST_KEY, String(nb));
            return nb;
          });
          return;
        }
        if (o.x + o.w < -20) obstacles.splice(i, 1);
      }

      localScore += 0.12;
      speed = 4.2 + localScore / 220;
      setScore(Math.floor(localScore));

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };
  }, [running]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t("game.title")}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-background/85 px-4 backdrop-blur-md"
    >
      <div className="glow-ring w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-3">
            <Gamepad2 size={16} className="text-accent" aria-hidden="true" />
            <span className="font-mono text-xs tracking-[0.2em] text-foreground">
              {t("game.title")}
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.16em] text-muted-foreground">
            <span>
              {t("game.score")} <span className="text-accent">{score}</span>
            </span>
            <span>
              {t("game.best")} <span className="text-foreground">{best}</span>
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t("game.close")}
              className="rounded-md border border-border p-1.5 text-foreground hover:border-accent hover:text-accent"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        <div
          className="relative"
          onPointerDown={() => {
            jumpRef.current = true;
          }}
        >
          <canvas ref={canvasRef} className="grid-bg block h-[260px] w-full touch-none" />
          {!running && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/70 text-center">
              {over && (
                <p className="font-mono text-sm tracking-[0.24em] text-destructive">
                  {t("game.over")}
                </p>
              )}
              <p className="max-w-sm px-6 text-sm text-muted-foreground">{t("game.intro")}</p>
              <button
                type="button"
                onClick={start}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-mono text-[11px] font-semibold tracking-[0.18em] text-accent-foreground uppercase"
              >
                <Play size={13} aria-hidden="true" />
                {over ? t("game.restart") : t("game.start")}
              </button>
              <p className="mono-label">{t("game.hint")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
