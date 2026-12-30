import { useEffect, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';

interface ReelScene {
  id: number;
  code: string;
  label: string;
  headline: string;
  caption: string;
}

const SCENES: ReelScene[] = [
  {
    id: 0,
    code: '01',
    label: 'Web Dev',
    headline: 'WE BUILD FAST WEBSITES.',
    caption: 'Responsive layouts, clean code, smooth interactions',
  },
  {
    id: 1,
    code: '02',
    label: 'UI/UX',
    headline: 'DESIGNED FOR CLARITY.',
    caption: 'Interfaces, prototypes, dashboards that feel effortless',
  },
  {
    id: 2,
    code: '03',
    label: 'Brand',
    headline: 'DESIGN. BUILD. SHIP.',
    caption: 'Bold visual identity & kinetic motion graphics',
  },
  {
    id: 3,
    code: '04',
    label: 'AI Flow',
    headline: 'SMART DIGITAL SYSTEMS.',
    caption: 'Connected workflows & practical automation',
  },
];

const SCENE_DURATION_MS = 4000;

function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `00:${String(s).padStart(2, '0')}`;
}

export function HeroShowreel({ wide = false }: { wide?: boolean }) {
  const [activeScene, setActiveScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);

  const totalDurationMs = SCENES.length * SCENE_DURATION_MS;

  useEffect(() => {
    if (!isPlaying) return;

    const tickMs = 80;
    const timer = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = (prev + tickMs) % totalDurationMs;
        const nextScene = Math.floor(next / SCENE_DURATION_MS);
        setActiveScene(nextScene);
        return next;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, totalDurationMs]);

  const handleSelectScene = (index: number) => {
    setActiveScene(index);
    setElapsedMs(index * SCENE_DURATION_MS);
  };

  const progressPct = Math.min(100, (elapsedMs / totalDurationMs) * 100);
  const scene = SCENES[activeScene];

  return (
    <div
      className={`showreel-card ${wide ? 'showreel-wide' : ''} ${isPlaying ? 'is-playing' : 'is-paused'}`}
      aria-label="Studio Four animated web showreel"
    >
      <div className="showreel-viewport">
        <div className="showreel-dot-grid" aria-hidden="true" />
        <div className="showreel-glow showreel-glow-a" aria-hidden="true" />
        <div className="showreel-glow showreel-glow-b" aria-hidden="true" />

        {/* Top chrome */}
        <div className="showreel-topbar">
          <div className="showreel-live-pill">
            <span className={`showreel-dot ${isPlaying ? 'is-live' : ''}`} aria-hidden="true" />
            <span>{isPlaying ? 'AGENCY SHOWREEL · PLAYING' : 'SHOWREEL · PAUSED'}</span>
          </div>
          <span className="showreel-scene-tag">
            {scene.code} / 0{SCENES.length} · {scene.label.toUpperCase()}
          </span>
        </div>

        {/* Animated Widescreen Stage */}
        <div key={activeScene} className="showreel-stage">
          {activeScene === 0 && (
            <div className="reel-scene reel-web" aria-hidden="true">
              <div className="reel-wide-copy">
                <span className="reel-kicker">01 · WEBSITE DEVELOPMENT</span>
                <div className="reel-big-title">{scene.headline}</div>
                <p className="reel-sub">{scene.caption}</p>
              </div>
              <div className="reel-browser-wrap">
                <div className="reel-browser">
                  <div className="reel-browser-bar">
                    <span />
                    <span />
                    <span />
                    <i className="reel-url" />
                  </div>
                  <div className="reel-browser-body">
                    <div className="reel-hero-block">
                      <div className="reel-bar w-75" />
                      <div className="reel-bar w-50 dim" />
                      <div className="reel-cta-chip" />
                    </div>
                    <div className="reel-card-trio">
                      <div className="reel-mini-tile t-blue" />
                      <div className="reel-mini-tile t-pink" />
                      <div className="reel-mini-tile t-purple" />
                    </div>
                  </div>
                </div>
                <div className="reel-cursor" />
                <div className="reel-float-tag">&lt;/&gt; LIVE BUILD</div>
              </div>
            </div>
          )}

          {activeScene === 1 && (
            <div className="reel-scene reel-uiux" aria-hidden="true">
              <div className="reel-wide-copy">
                <span className="reel-kicker">02 · UI/UX DESIGN</span>
                <div className="reel-big-title">{scene.headline}</div>
                <p className="reel-sub">{scene.caption}</p>
              </div>
              <div className="reel-dash-wrap">
                <div className="reel-dash">
                  <aside className="reel-dash-nav">
                    <span className="active" />
                    <span />
                    <span />
                    <span />
                  </aside>
                  <div className="reel-dash-content">
                    <div className="reel-kpi-row">
                      <div className="reel-kpi" />
                      <div className="reel-kpi pink" />
                      <div className="reel-kpi" />
                    </div>
                    <div className="reel-chart-bars">
                      <span style={{ '--bar-h': '38%', '--bar-d': '0ms' } as CSSProperties} />
                      <span style={{ '--bar-h': '68%', '--bar-d': '80ms' } as CSSProperties} />
                      <span style={{ '--bar-h': '52%', '--bar-d': '160ms' } as CSSProperties} />
                      <span style={{ '--bar-h': '88%', '--bar-d': '240ms' } as CSSProperties} />
                      <span style={{ '--bar-h': '64%', '--bar-d': '320ms' } as CSSProperties} />
                      <span style={{ '--bar-h': '96%', '--bar-d': '400ms' } as CSSProperties} />
                    </div>
                  </div>
                </div>
                <div className="reel-swatch-strip">
                  <i style={{ background: '#1E3A8A' }} />
                  <i style={{ background: '#4A2FA8' }} />
                  <i style={{ background: '#8B3EA8' }} />
                  <i style={{ background: '#E83E9B' }} />
                </div>
              </div>
            </div>
          )}

          {activeScene === 2 && (
            <div className="reel-scene reel-brand" aria-hidden="true">
              <div className="reel-brand-mark">
                <span className="mark-sq" />
                <span className="mark-circ" />
              </div>
              <div className="reel-kinetic-words">
                <span style={{ animationDelay: '40ms' }}>DESIGN.</span>
                <span style={{ animationDelay: '160ms' }}>BUILD.</span>
                <span className="accent" style={{ animationDelay: '280ms' }}>
                  SHIP.
                </span>
              </div>
              <p className="reel-sub center">{scene.caption}</p>
              <div className="reel-orbit-ring" />
              <div className="reel-orbit-ring r2" />
            </div>
          )}

          {activeScene === 3 && (
            <div className="reel-scene reel-ai" aria-hidden="true">
              <div className="reel-big-title center">{scene.headline}</div>
              <div className="reel-workflow">
                <div className="reel-node" style={{ animationDelay: '40ms' }}>
                  <strong>01</strong>
                  <span>IDEA</span>
                </div>
                <div className="reel-connector">
                  <span className="reel-pulse-dot" />
                </div>
                <div className="reel-node active" style={{ animationDelay: '180ms' }}>
                  <strong>02</strong>
                  <span>DESIGN</span>
                </div>
                <div className="reel-connector">
                  <span className="reel-pulse-dot d2" />
                </div>
                <div className="reel-node" style={{ animationDelay: '320ms' }}>
                  <strong>03</strong>
                  <span>BUILD</span>
                </div>
                <div className="reel-connector">
                  <span className="reel-pulse-dot d3" />
                </div>
                <div className="reel-node accent" style={{ animationDelay: '460ms' }}>
                  <strong>04</strong>
                  <span>LAUNCH</span>
                </div>
              </div>
              <div className="reel-ai-caption">{scene.caption}</div>
            </div>
          )}
        </div>

        {/* Bottom Caption & Timecode */}
        <div className="showreel-caption-row">
          <span className="showreel-caption">{scene.label} Showcase</span>
          <span className="showreel-timecode">
            {formatTime(elapsedMs / 1000)} / {formatTime(totalDurationMs / 1000)}
          </span>
        </div>

        <div className="showreel-progress-track" aria-hidden="true">
          <div className="showreel-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Controls Strip */}
      <div className="showreel-controls">
        <button
          type="button"
          className="showreel-play-btn"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause animated showreel' : 'Play animated showreel'}
        >
          {isPlaying ? (
            <Pause size={14} fill="currentColor" />
          ) : (
            <Play size={14} fill="currentColor" />
          )}
          <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
        </button>

        <div className="showreel-chapters" role="tablist" aria-label="Showreel chapters">
          {SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeScene === idx}
              className={`showreel-chapter-btn ${activeScene === idx ? 'is-active' : ''}`}
              onClick={() => handleSelectScene(idx)}
            >
              <span>{item.code}</span>
              <span className="chapter-name">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
