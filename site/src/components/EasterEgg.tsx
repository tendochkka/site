import { useCallback, useEffect, useState } from "react";
import { Terminal } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { MiniGame } from "./MiniGame";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Easter eggs: konami code -> secret mode + mini-game, console message, hidden launcher. */
export function EasterEgg() {
  const { t } = useI18n();
  const [gameOpen, setGameOpen] = useState(false);
  const [secret, setSecret] = useState(false);

  const openGame = useCallback(() => setGameOpen(true), []);

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(
      "%c> andrey.dev%c\n  Nice, you opened the console.\n  Try the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A\n  Telegram: https://t.me/tendochka",
      "color:#7CFF9E;font-family:monospace;font-size:16px;font-weight:bold",
      "color:#9aa;font-family:monospace",
    );
  }, []);

  useEffect(() => {
    let idx = 0;
    const onKey = (e: KeyboardEvent) => {
      const expected = KONAMI[idx];
      if (e.key.toLowerCase() === expected?.toLowerCase()) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          setSecret(true);
          setGameOpen(true);
          window.setTimeout(() => setSecret(false), 4000);
        }
      } else {
        idx = e.key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openGame}
        aria-label={t("game.open")}
        title={t("game.open")}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
      >
        <Terminal size={13} aria-hidden="true" />
        <span className="hidden sm:inline">{t("game.label")}</span>
      </button>

      {secret && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-[95] -translate-x-1/2 rounded-md border border-accent/50 bg-surface px-5 py-3 font-mono text-[11px] tracking-[0.2em] text-accent uppercase"
        >
          {t("egg.found")}
        </div>
      )}

      <MiniGame open={gameOpen} onClose={() => setGameOpen(false)} />
    </>
  );
}
