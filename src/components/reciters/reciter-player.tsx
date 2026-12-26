"use client";

import { useMemo, useRef, useState } from "react";
import { Play, Pause, Download, Search, Loader2 } from "lucide-react";

export interface PlayerSurah {
  id: number;
  nameEn: string;
  nameAr: string;
}

interface Props {
  reciterName: string;
  /** mp3quran.net base; the file is `{base}/{surah padded to 3}.mp3`. */
  baseUrl: string;
  surahs: PlayerSurah[];
}

function surahUrl(baseUrl: string, id: number) {
  return `${baseUrl}/${String(id).padStart(3, "0")}.mp3`;
}

function fmt(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Plays a reciter's complete surah recordings on the reciter's own page.
 *
 * The profile pages used to be biography plus a grid of links out to
 * /surah/N, which meant someone searching a reciter's name to hear them had
 * to navigate again. Audio lives here now; the surah links stay below as
 * internal links for readers who want the text alongside.
 *
 * Deliberately plain: one <audio> element, no media library, no animation
 * dependency. The page it sits on is statically prerendered and this is the
 * only client component on it.
 */
export function ReciterPlayer({ reciterName, baseUrl, surahs }: Props) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState<number | null>(null);
  const [query, setQuery] = useState("");

  const current = useMemo(
    () => surahs.find((s) => s.id === currentId) ?? null,
    [surahs, currentId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return surahs;
    return surahs.filter(
      (s) =>
        s.nameEn.toLowerCase().includes(q) ||
        s.nameAr.includes(query.trim()) ||
        String(s.id) === q
    );
  }, [surahs, query]);

  function select(id: number) {
    const audio = audioRef.current;
    if (!audio) return;

    if (id === currentId) {
      if (audio.paused) {
        void audio.play().catch(() => setFailed(id));
      } else {
        audio.pause();
      }
      return;
    }

    setFailed(null);
    setCurrentId(id);
    setElapsed(0);
    setDuration(0);
    setLoading(true);
    audio.src = surahUrl(baseUrl, id);
    void audio.play().catch(() => {
      setLoading(false);
      setFailed(id);
    });
  }

  function playNext() {
    if (currentId == null) return;
    const i = surahs.findIndex((s) => s.id === currentId);
    if (i >= 0 && i < surahs.length - 1) select(surahs[i + 1].id);
  }

  function seek(e: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(duration) || duration <= 0) return;
    const t = (Number(e.target.value) / 1000) * duration;
    audio.currentTime = t;
    setElapsed(t);
  }

  return (
    <section
      className="rounded-2xl border bg-card p-6 md:p-8 shadow-sm"
      aria-label={`Listen to ${reciterName}`}
    >
      <h2 className="text-xl md:text-2xl font-bold mb-2">
        Listen to {reciterName}
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        All 114 surahs, recorded as continuous recitations. Press play - nothing
        to install and no sign-up.
      </p>

      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => {
          setPlaying(true);
          setLoading(false);
        }}
        onPause={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={playNext}
        onError={() => {
          setLoading(false);
          setPlaying(false);
          setFailed(currentId);
        }}
      />

      {/* Now playing */}
      {current && (
        <div className="mb-6 rounded-xl border bg-background p-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => select(current.id)}
              aria-label={playing ? `Pause Surah ${current.nameEn}` : `Play Surah ${current.nameEn}`}
              className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              ) : playing ? (
                <Pause className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Play className="h-5 w-5 ms-0.5" aria-hidden="true" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <p className="font-semibold truncate">
                Surah {current.nameEn}{" "}
                <span
                  dir="rtl"
                  lang="ar"
                  className="font-arabic-ui text-muted-foreground"
                >
                  {current.nameAr}
                </span>
              </p>
              <p className="text-xs text-muted-foreground tabular-nums">
                {fmt(elapsed)} / {fmt(duration)}
              </p>
            </div>

            <a
              href={surahUrl(baseUrl, current.id)}
              download
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs hover:border-primary hover:text-primary transition-colors"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              MP3
            </a>
          </div>

          <input
            type="range"
            min={0}
            max={1000}
            value={duration > 0 ? Math.round((elapsed / duration) * 1000) : 0}
            onChange={seek}
            aria-label={`Seek within Surah ${current.nameEn}`}
            className="mt-3 w-full accent-primary"
          />

          {failed === current.id && (
            <p role="alert" className="mt-2 text-xs text-destructive">
              This recording could not be loaded. It may be temporarily
              unavailable from the audio source - try another surah, or{" "}
              <a
                href={surahUrl(baseUrl, current.id)}
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                open the file directly
              </a>
              .
            </p>
          )}
        </div>
      )}

      {/* Surah picker */}
      <div className="relative mb-3">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a surah by name or number"
          aria-label="Find a surah"
          className="w-full rounded-lg border bg-background ps-9 pe-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      <ul className="grid max-h-96 grid-cols-1 gap-1 overflow-y-auto pe-1 sm:grid-cols-2">
        {filtered.map((s) => {
          const active = s.id === currentId;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => select(s.id)}
                aria-current={active ? "true" : undefined}
                className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-start text-sm transition-colors ${
                  active
                    ? "border-primary bg-primary/10 text-primary"
                    : "hover:border-primary/60 hover:text-primary"
                }`}
              >
                <span className="w-6 shrink-0 text-xs tabular-nums text-muted-foreground">
                  {s.id}
                </span>
                {active && playing ? (
                  <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span className="flex-1 truncate">{s.nameEn}</span>
                <span
                  dir="rtl"
                  lang="ar"
                  className="shrink-0 font-arabic-ui text-muted-foreground"
                >
                  {s.nameAr}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <p className="py-4 text-center text-sm text-muted-foreground">
          No surah matches “{query}”.
        </p>
      )}
    </section>
  );
}
