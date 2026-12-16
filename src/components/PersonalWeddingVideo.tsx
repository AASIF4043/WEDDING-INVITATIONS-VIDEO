import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { CustomerData, PreviewMotif, PromptCategory, WeddingPrompt } from '../types';
import { interpolateText, resolveDataForPrompt } from '../utils/promptFormatter';

interface PersonalWeddingVideoProps {
  prompt: WeddingPrompt;
  customerData: CustomerData;
  thumbnail?: boolean;
  compact?: boolean;
  showControls?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rot: number;
  vRot: number;
  phase: number;
  tone: string;
}

const SCENE_DURATION_MS = 3800; // 6 scenes * 3.8s = 22.8s (15-25s luxury invitation hold pace)
const TOTAL_SCENES = 6;

function getMotifPalette(category: PromptCategory, accentHex: string): string[] {
  if (category === 'muslim') {
    return [accentHex, '#E8CE96', '#F4D4DC', '#FAF8F5', '#C7A96B'];
  }
  if (category === 'royal') {
    return [accentHex, '#F2B84B', '#F4C6CE', '#E8CE96', '#FFF3D6'];
  }
  return [accentHex, '#FAF8F5', '#E8CE96', '#D5E2D4', '#C9DBE8'];
}

function createParticle(
  width: number,
  height: number,
  motif: PreviewMotif,
  palette: string[],
  randomY = true
): Particle {
  const tone = palette[Math.floor(Math.random() * palette.length)];
  const rising = motif === 'bubbles' || motif === 'lanterns' || motif === 'sparkles';
  const y = randomY ? Math.random() * height : rising ? height + 16 : -16;

  return {
    x: Math.random() * width,
    y,
    vx: (Math.random() - 0.5) * (motif === 'snow' || motif === 'petals' ? 0.5 : 0.3),
    vy: rising
      ? -(0.3 + Math.random() * 0.65)
      : motif === 'stars'
        ? (Math.random() - 0.5) * 0.14
        : 0.3 + Math.random() * 0.7,
    size:
      motif === 'lanterns'
        ? 4 + Math.random() * 4
        : motif === 'pearls' || motif === 'bubbles'
          ? 2 + Math.random() * 3.5
          : motif === 'stars' || motif === 'sparkles'
            ? 1.5 + Math.random() * 2.8
            : 3.5 + Math.random() * 4,
    alpha: 0.35 + Math.random() * 0.5,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.03,
    phase: Math.random() * Math.PI * 2,
    tone,
  };
}

const CommunityCrest: React.FC<{
  category: PromptCategory;
  initials: string;
  compact?: boolean;
}> = ({ category, initials, compact }) => {
  const boxSize = compact ? 'h-8 w-8' : 'h-11 w-11';

  if (category === 'muslim') {
    return (
      <div
        className={`mx-auto flex ${boxSize} items-center justify-center rounded-full border border-[#E8CE96]/80 bg-[#100D0B]/70 shadow-[0_0_20px_rgba(232,206,150,0.3)]`}
      >
        <svg viewBox="0 0 48 48" className="h-6 w-6 text-[#E8CE96]" fill="none">
          <rect x="13" y="13" width="22" height="22" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
          <rect
            x="13"
            y="13"
            width="22"
            height="22"
            transform="rotate(45 24 24)"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.7"
          />
          <path d="M27.5 16.5a8.2 8.2 0 1 0 0 15 6.8 6.8 0 0 1 0-15Z" fill="currentColor" />
          <circle cx="29.5" cy="24" r="1.5" fill="currentColor" />
        </svg>
      </div>
    );
  }

  if (category === 'royal') {
    return (
      <div
        className={`mx-auto flex ${boxSize} items-center justify-center rounded-full border border-[#E8CE96]/80 bg-[#100D0B]/70 shadow-[0_0_20px_rgba(232,206,150,0.3)]`}
      >
        <svg viewBox="0 0 48 48" className="h-6 w-6 text-[#E8CE96]" fill="none">
          <path
            d="M11 30L14 18L20 23L24 14L28 23L34 18L37 30H11Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="24" cy="12.5" r="1.6" fill="currentColor" />
          <path d="M15 34.5C18 32.5 30 32.5 33 34.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto flex ${boxSize} items-center justify-center rounded-full border border-[#E8CE96]/80 bg-[#100D0B]/70 shadow-[0_0_18px_rgba(232,206,150,0.24)]`}
    >
      <span className="font-serif text-xs font-semibold tracking-wider text-[#E8CE96]">
        {initials}
      </span>
    </div>
  );
};

const CoupleSilhouetteArt: React.FC<{ category: PromptCategory }> = ({ category }) => {
  // Subtle romantic architectural couple illustration tailored by community attire
  return (
    <svg viewBox="0 0 160 120" className="mx-auto h-20 w-28 opacity-85" fill="none">
      <defs>
        <radialGradient id="coupleHalo" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#E8CE96" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E8CE96" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="54" r="50" fill="url(#coupleHalo)" />
      {/* Groom figure */}
      <circle cx="64" cy="37" r="9.5" fill="#F5E6C8" fillOpacity="0.92" />
      {category === 'royal' && (
        <path d="M55 32 Q64 22 73 32 Z" fill="#E8CE96" />
      )}
      <path d="M47 95 C47 64 52 50 64 50 C76 50 80 64 80 95 Z" fill="#E8CE96" fillOpacity="0.72" />
      {/* Bride figure */}
      <circle cx="95" cy="40" r="9" fill="#F5E6C8" fillOpacity="0.95" />
      {/* Flowing veil / dupatta */}
      <path
        d="M95 31 C106 31 114 48 118 92 L82 92 C82 64 85 45 95 31 Z"
        fill="#FAF8F5"
        fillOpacity="0.58"
      />
      {/* Joined hands spark */}
      <circle cx="80" cy="67" r="3" fill="#FFF3D6" />
    </svg>
  );
};

const ArchitecturalFrame: React.FC<{
  category: PromptCategory;
  thumbnail?: boolean;
}> = ({ category, thumbnail }) => {
  if (category === 'muslim') {
    return (
      <svg
        viewBox="0 0 240 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M16 404 V130 C16 74 68 38 120 18 C172 38 224 74 224 130 V404 Z"
          stroke="#E8CE96"
          strokeOpacity="0.6"
          strokeWidth={thumbnail ? '2' : '1.4'}
        />
        <path
          d="M24 396 V134 C24 83 72 49 120 30 C168 49 216 83 216 134 V396 Z"
          stroke="#E8CE96"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <line x1="68" y1="0" x2="68" y2="42" stroke="#E8CE96" strokeOpacity="0.55" strokeWidth="1" />
        <polygon points="68,42 63,50 68,59 73,50" fill="#E8CE96" fillOpacity="0.78" />
        <line x1="172" y1="0" x2="172" y2="42" stroke="#E8CE96" strokeOpacity="0.55" strokeWidth="1" />
        <polygon points="172,42 167,50 172,59 177,50" fill="#E8CE96" fillOpacity="0.78" />
      </svg>
    );
  }

  if (category === 'royal') {
    return (
      <svg
        viewBox="0 0 240 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M16 404 V118 Q36 96 58 84 Q78 60 100 46 Q120 24 140 46 Q162 60 182 84 Q204 96 224 118 V404 Z"
          stroke="#E8CE96"
          strokeOpacity="0.62"
          strokeWidth={thumbnail ? '2.1' : '1.5'}
        />
        <path
          d="M24 396 V122 Q42 103 63 91 Q81 69 102 56 Q120 37 138 56 Q159 69 177 91 Q198 103 216 122 V396 Z"
          stroke="#E8CE96"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        <path d="M32 384 Q42 392 52 384 Z" fill="#E8CE96" fillOpacity="0.72" />
        <ellipse cx="42" cy="379" rx="2.3" ry="4.2" fill="#FDE68A" fillOpacity="0.9" />
        <path d="M188 384 Q198 392 208 384 Z" fill="#E8CE96" fillOpacity="0.72" />
        <ellipse cx="198" cy="379" rx="2.3" ry="4.2" fill="#FDE68A" fillOpacity="0.9" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 420"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <path
        d="M18 404 V136 A102 102 0 0 1 222 136 V404 Z"
        stroke="#E8CE96"
        strokeOpacity="0.58"
        strokeWidth={thumbnail ? '1.9' : '1.3'}
      />
      <path
        d="M26 396 V138 A94 94 0 0 1 214 138 V396 Z"
        stroke="#FAF8F5"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      <circle cx="34" cy="40" r="3" fill="#E8CE96" fillOpacity="0.6" />
      <ellipse cx="46" cy="30" rx="5" ry="2.2" transform="rotate(-24 46 30)" fill="#D5E2D4" fillOpacity="0.7" />
      <circle cx="206" cy="40" r="3" fill="#E8CE96" fillOpacity="0.6" />
      <ellipse cx="194" cy="30" rx="5" ry="2.2" transform="rotate(24 194 30)" fill="#D5E2D4" fillOpacity="0.7" />
    </svg>
  );
};

export const PersonalWeddingVideo: React.FC<PersonalWeddingVideoProps> = ({
  prompt,
  customerData,
  thumbnail = false,
  compact = false,
  showControls = true,
}) => {
  const displayData = useMemo(() => resolveDataForPrompt(prompt, customerData), [prompt, customerData]);
  const initialScene = useMemo(() => {
    if (!thumbnail) return 0;
    const numeric = parseInt(prompt.number.replace(/\D/g, ''), 10) || 1;
    return numeric % TOTAL_SCENES;
  }, [thumbnail, prompt.number]);

  const [sceneIndex, setSceneIndex] = useState(initialScene);
  const [isPlaying, setIsPlaying] = useState(true);
  const [doorsOpen, setDoorsOpen] = useState(!thumbnail);
  const [sealBloomed, setSealBloomed] = useState(false);
  const [carouselStep, setCarouselStep] = useState(0);
  const [countdownSec, setCountdownSec] = useState(14);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setSceneIndex(initialScene);
    setDoorsOpen(false);
    const openTimer = setTimeout(() => setDoorsOpen(true), 120);
    return () => clearTimeout(openTimer);
  }, [prompt.id, initialScene]);

  // Animate date-reveal bloom inside Scene 3 (index 2)
  useEffect(() => {
    if (sceneIndex === 2) {
      setSealBloomed(false);
      const t = setTimeout(() => setSealBloomed(true), 240);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [sceneIndex]);

  // Auto-advance scenes every 3.8s (~22.8s total loop with reading holds)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % TOTAL_SCENES);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Sub-timer for Festival Carousel & Moments Story Slider + Countdown Seconds
  useEffect(() => {
    if (!isPlaying || thumbnail) return;
    const subTimer = setInterval(() => {
      setCarouselStep((prev) => (prev + 1) % 3);
      setCountdownSec((prev) => (prev > 0 ? prev - 1 : 59));
    }, 1250);
    return () => clearInterval(subTimer);
  }, [isPlaying, thumbnail]);

  // 60fps Particle & Volumetric Light Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(120, Math.round(rect.width || 240));
    const height = Math.max(180, Math.round(rect.height || 420));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = getMotifPalette(prompt.category, prompt.accentHex);
    const count = thumbnail ? 14 : 26;
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, prompt.previewMotif, palette, true)
    );

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.016;
      ctx.clearRect(0, 0, width, height);

      const sweepX = ((Math.sin(tick * 0.5) + 1) * 0.5) * width;
      const beam = ctx.createRadialGradient(sweepX, height * 0.22, 6, sweepX, height * 0.22, width * 0.78);
      beam.addColorStop(0, 'rgba(232, 206, 150, 0.2)');
      beam.addColorStop(1, 'rgba(232, 206, 150, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += 0.03;
        p.rot += p.vRot;
        p.x += p.vx + Math.sin(p.phase) * 0.2;
        p.y += p.vy;

        if (p.y > height + 20 || p.y < -20 || p.x < -20 || p.x > width + 20) {
          Object.assign(p, createParticle(width, height, prompt.previewMotif, palette, false));
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha =
          prompt.previewMotif === 'stars' || prompt.previewMotif === 'sparkles'
            ? p.alpha * (0.45 + 0.55 * Math.abs(Math.sin(p.phase * 1.4)))
            : p.alpha;

        if (prompt.previewMotif === 'petals' || prompt.previewMotif === 'leaves') {
          ctx.fillStyle = p.tone;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (prompt.previewMotif === 'lanterns') {
          const glow = ctx.createRadialGradient(0, 0, 0.5, 0, 0, p.size * 2.1);
          glow.addColorStop(0, '#FFF5CC');
          glow.addColorStop(0.45, '#E8CE96');
          glow.addColorStop(1, 'rgba(232, 206, 150, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FBE8A6';
          ctx.fillRect(-p.size * 0.4, -p.size * 0.55, p.size * 0.8, p.size * 1.1);
        } else if (prompt.previewMotif === 'bubbles' || prompt.previewMotif === 'pearls') {
          ctx.strokeStyle = p.tone;
          ctx.lineWidth = 1;
          ctx.fillStyle = prompt.previewMotif === 'pearls' ? p.tone : 'rgba(255,255,255,0.16)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = p.tone;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (isPlaying) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, [prompt.id, prompt.previewMotif, prompt.category, prompt.accentHex, thumbnail, isPlaying]);

  const greeting = interpolateText('[GREETING_TITLE]', displayData);
  const groom = interpolateText('[GROOM_NAME]', displayData);
  const bride = interpolateText('[BRIDE_NAME]', displayData);
  const groomParents = interpolateText('[GROOM_PARENTS]', displayData);
  const brideParents = interpolateText('[BRIDE_PARENTS]', displayData);
  const dateText = interpolateText('[WEDDING_DATE]', displayData);
  const timeText = interpolateText('[EVENT_TIME]', displayData);
  const venue = interpolateText('[VENUE_NAME]', displayData);
  const timeline = interpolateText('[EVENTS_TIMELINE]', displayData);
  const dressCode = interpolateText('[DRESS_CODE]', displayData);

  const eventParts = timeline
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const carouselItems = eventParts.length >= 3 ? eventParts.slice(0, 3) : [eventParts[0] || timeline, 'Ceremony Celebration', 'Grand Reception'];
  const activeEventIdx = carouselStep % carouselItems.length;
  const prevEventIdx = (activeEventIdx - 1 + carouselItems.length) % carouselItems.length;
  const nextEventIdx = (activeEventIdx + 1) % carouselItems.length;

  const momentCaptions = ['Written in the Stars', 'Reaching for You', 'Forever Begins'];
  const activeMomentCaption = momentCaptions[carouselStep % momentCaptions.length];

  const initials = `${groom.slice(0, 1)}&${bride.slice(0, 1)}`;

  const frameClass = thumbnail
    ? 'aspect-[9/16] w-full h-full'
    : displayData.aspectRatio === '16:9'
      ? 'aspect-video w-full'
      : compact
        ? 'aspect-[9/16] max-h-[340px] w-full max-w-[205px]'
        : 'aspect-[9/16] max-h-[420px] w-full max-w-[245px]';

  const sectionSubtitle =
    prompt.category === 'muslim'
      ? 'Nikah · Walima Invitation'
      : prompt.category === 'royal'
        ? 'Royal Heritage Proclamation'
        : prompt.category === 'nri'
          ? 'Destination Celebration'
          : prompt.styleTag;

  const currentSec = Math.min(22, Math.round(sceneIndex * 3.8 + 2));

  return (
    <div className={thumbnail ? 'h-full w-full' : 'space-y-3'}>
      <div
        className={`relative mx-auto overflow-hidden ${
          thumbnail ? 'rounded-lg' : 'rounded-xl border border-[#C9B382]/70 shadow-lg'
        } ${frameClass}`}
        style={{
          background: `radial-gradient(circle at 50% 25%, ${prompt.bgGradient[1]} 0%, ${prompt.bgGradient[0]} 80%)`,
        }}
      >
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
        <ArchitecturalFrame category={prompt.category} thumbnail={thumbnail} />

        {/* Scene 01 Opening Doors */}
        {!thumbnail && sceneIndex === 0 && (
          <>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#E8CE96]/50 transition-transform duration-1000 ease-out"
              style={{
                background: `linear-gradient(90deg, ${prompt.bgGradient[0]}F5 0%, ${prompt.bgGradient[1]}E0 100%)`,
                transform: doorsOpen ? 'translateX(-100%)' : 'translateX(0%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#E8CE96]/50 transition-transform duration-1000 ease-out"
              style={{
                background: `linear-gradient(270deg, ${prompt.bgGradient[0]}F5 0%, ${prompt.bgGradient[1]}E0 100%)`,
                transform: doorsOpen ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
          </>
        )}

        {/* High-Contrast Story Content */}
        <div
          className={`relative z-10 flex h-full flex-col items-center justify-center text-center text-[#FAF8F5] ${
            thumbnail ? 'px-1.5 py-2' : 'px-4 py-7'
          }`}
        >
          {thumbnail ? (
            <div className="flex w-full flex-col items-center space-y-1.5 rounded-md bg-[#100D0B]/60 px-1 py-1.5 backdrop-blur-[2px]">
              <CommunityCrest category={prompt.category} initials={initials} compact />
              <p className="line-clamp-1 font-mono text-[6px] tracking-[0.14em] text-[#E8CE96] uppercase">
                {prompt.number} · 22s
              </p>
              <p className="line-clamp-2 font-serif text-[11px] font-semibold leading-tight text-white">
                {groom}
                <span className="mx-0.5 text-[#E8CE96]">&amp;</span>
                {bride}
              </p>
              <p className="line-clamp-1 text-[6.5px] text-[#FAF8F5]/90">
                {sceneIndex === 2
                  ? dateText
                  : sceneIndex === 3
                    ? 'Festivities Carousel'
                    : sceneIndex === 4
                      ? 'Our Story Photos'
                      : venue.split(',')[0]}
              </p>
            </div>
          ) : (
            <>
              {/* Scene 01: Opening Crest & Greeting (Hold) */}
              {sceneIndex === 0 && (
                <div className="w-full space-y-3 rounded-xl border border-[#E8CE96]/55 bg-[#100D0B]/74 px-4 py-5 backdrop-blur-xs">
                  <CommunityCrest category={prompt.category} initials={initials} />
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E8CE96] uppercase">
                    {sectionSubtitle}
                  </p>
                  <p className="font-serif text-xl font-semibold leading-snug text-white">
                    {greeting}
                  </p>
                  <p className="text-[10px] text-[#E5DFD5]">
                    {prompt.category === 'muslim'
                      ? 'With Duas & Blessings'
                      : prompt.category === 'royal'
                        ? 'Royal Family Proclamation'
                        : 'You Are Cordially Invited'}
                  </p>
                </div>
              )}

              {/* Scene 02: Bride & Groom Portrait Arch + Parents */}
              {sceneIndex === 1 && (
                <div className="w-full space-y-1.5 rounded-xl border border-[#E8CE96]/55 bg-[#100D0B]/76 px-3.5 py-4 backdrop-blur-xs">
                  <CoupleSilhouetteArt category={prompt.category} />
                  <p className="text-[9px] font-semibold tracking-[0.18em] text-[#E8CE96] uppercase">
                    {prompt.category === 'muslim'
                      ? 'In The Name Of Allah · With Families'
                      : 'Together With Their Families'}
                  </p>
                  <p className="font-serif text-xl font-semibold leading-tight text-white">
                    {groom}
                  </p>
                  <p className="text-[9px] leading-tight text-[#FAF8F5]/85">{groomParents}</p>
                  <p className="font-serif text-sm italic text-[#E8CE96]">&amp;</p>
                  <p className="font-serif text-xl font-semibold leading-tight text-white">
                    {bride}
                  </p>
                  <p className="text-[9px] leading-tight text-[#FAF8F5]/85">{brideParents}</p>
                </div>
              )}

              {/* Scene 03: Date Revealing Animation + Ring Countdown */}
              {sceneIndex === 2 && (
                <div className="w-full space-y-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.22em] text-[#E8CE96] uppercase">
                    Save The Date · Date Reveal
                  </p>
                  <div
                    className={`mx-auto flex flex-col items-center justify-center rounded-full border-2 border-[#E8CE96] bg-[#100D0B]/82 px-4 py-5 shadow-[0_0_28px_rgba(232,206,150,0.35)] transition-all duration-700 ${
                      sealBloomed ? 'scale-100 opacity-100' : 'scale-75 opacity-60'
                    }`}
                  >
                    <p className="font-serif text-lg font-semibold text-white">{dateText}</p>
                    <p className="mt-0.5 text-[10px] font-medium text-[#E8CE96]">{timeText}</p>
                    <p className="mt-1.5 line-clamp-2 max-w-[170px] text-[9.5px] leading-snug text-[#FAF8F5]/95">
                      {venue}
                    </p>
                  </div>
                  <div className="grid grid-cols-4 gap-1 pt-0.5 font-mono text-[8.5px] text-[#E8CE96] tabular-nums">
                    <div className="rounded border border-[#E8CE96]/40 bg-[#100D0B]/75 py-1">79 D</div>
                    <div className="rounded border border-[#E8CE96]/40 bg-[#100D0B]/75 py-1">10 H</div>
                    <div className="rounded border border-[#E8CE96]/40 bg-[#100D0B]/75 py-1">52 M</div>
                    <div className="rounded border border-[#E8CE96]/40 bg-[#100D0B]/75 py-1">
                      {countdownSec < 10 ? `0${countdownSec}` : countdownSec} S
                    </div>
                  </div>
                </div>
              )}

              {/* Scene 04: Wedding Festivals 3D Horizontal Carousel */}
              {sceneIndex === 3 && (
                <div className="w-full space-y-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.18em] text-[#E8CE96] uppercase">
                    Swipe Celebrations · Wedding Festivities
                  </p>
                  <div className="relative flex items-center justify-center gap-1.5 overflow-hidden py-1">
                    {/* Left peeking card */}
                    <div className="w-10 shrink-0 rounded-t-full rounded-b-md border border-[#E8CE96]/25 bg-[#100D0B]/55 py-6 text-[7px] text-[#FAF8F5]/55 opacity-60">
                      <span className="block truncate px-1">{carouselItems[prevEventIdx]}</span>
                    </div>

                    {/* Center Active Arched Carousel Card */}
                    <div className="flex-1 rounded-t-[80px] rounded-b-xl border border-[#E8CE96]/80 bg-[#100D0B]/85 px-3 py-4 shadow-xl transition-all duration-500">
                      <CommunityCrest category={prompt.category} initials={initials} compact />
                      <p className="mt-2 font-serif text-sm font-semibold leading-tight text-white">
                        {carouselItems[activeEventIdx]}
                      </p>
                      <p className="mt-1 line-clamp-1 text-[9px] text-[#E5DFD5]">
                        {venue.split(',')[0]}
                      </p>
                      <div className="mx-auto mt-2.5 flex items-center justify-center gap-1.5 rounded border border-[#E8CE96]/45 bg-white/10 px-2 py-1 text-[8.5px] text-[#FAF8F5]">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-xs border border-white/60 shrink-0"
                          style={{ backgroundColor: prompt.accentHex }}
                        />
                        <span className="truncate">{dressCode}</span>
                      </div>
                    </div>

                    {/* Right peeking card */}
                    <div className="w-10 shrink-0 rounded-t-full rounded-b-md border border-[#E8CE96]/25 bg-[#100D0B]/55 py-6 text-[7px] text-[#FAF8F5]/55 opacity-60">
                      <span className="block truncate px-1">{carouselItems[nextEventIdx]}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    {carouselItems.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1 rounded-full transition-all ${
                          idx === activeEventIdx ? 'w-4 bg-[#E8CE96]' : 'w-1.5 bg-[#FAF8F5]/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Scene 05: Bride & Groom Photo Story ("Our Story" Moments Carousel) */}
              {sceneIndex === 4 && (
                <div className="w-full space-y-2.5">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-[#E8CE96] uppercase">
                    Moments · Bride &amp; Groom Story
                  </p>
                  <div className="flex items-center justify-center gap-1.5">
                    <div className="h-14 w-9 shrink-0 overflow-hidden rounded-full border border-[#E8CE96]/35 bg-[#100D0B]/55 opacity-55" />
                    <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#E8CE96] bg-[#100D0B]/80 p-2 shadow-[0_0_24px_rgba(232,206,150,0.3)]">
                      <CoupleSilhouetteArt category={prompt.category} />
                      <span className="-mt-1 rounded bg-[#E8CE96] px-2 py-0.5 text-[8.5px] font-semibold text-[#181615]">
                        {activeMomentCaption}
                      </span>
                    </div>
                    <div className="h-14 w-9 shrink-0 overflow-hidden rounded-full border border-[#E8CE96]/35 bg-[#100D0B]/55 opacity-55" />
                  </div>
                  <p className="text-[9px] tracking-wider text-[#FAF8F5]/90 uppercase">
                    {groom} &amp; {bride}
                  </p>
                </div>
              )}

              {/* Scene 06: Grand Finale Reading Plaque */}
              {sceneIndex === 5 && (
                <div className="w-full space-y-2 rounded-xl border border-[#E8CE96]/70 bg-[#100D0B]/82 px-3.5 py-5 backdrop-blur-xs">
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-[#E8CE96] uppercase">
                    {prompt.category === 'muslim'
                      ? 'Dawat-e-Walima & Finale'
                      : prompt.category === 'royal'
                        ? 'Grand Royal Reception'
                        : 'Grand Reception Finale'}
                  </p>
                  <p className="font-serif text-xl font-semibold text-white">
                    {groom} &amp; {bride}
                  </p>
                  <p className="text-[10px] font-medium text-[#E8CE96]">
                    {dateText} · {timeText}
                  </p>
                  <p className="text-[10px] leading-snug text-[#FAF8F5]/95">{venue}</p>
                  <div className="mx-auto mt-2 rounded border border-[#E8CE96]/50 bg-white/10 px-2.5 py-1.5 text-[9.5px] text-[#FAF8F5]">
                    Dress Code: {dressCode}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Interactive Scrubber with 22s Runtime Indicator */}
      {!thumbnail && showControls && (
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-md border border-[#DCD4C8] bg-white px-2.5 py-1 text-xs font-medium text-[#181615] hover:border-[#124E3F] cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSceneIndex(0);
                setIsPlaying(true);
                setDoorsOpen(false);
                setTimeout(() => setDoorsOpen(true), 80);
              }}
              aria-label="Restart 22s Preview"
              className="rounded-md border border-[#DCD4C8] bg-white p-1.5 text-[#5A544E] hover:text-[#181615] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
            <span className="font-mono text-[10px] text-[#68625C] tabular-nums">
              00:{currentSec < 10 ? `0${currentSec}` : currentSec}/00:22
            </span>
          </div>

          <div className="flex items-center gap-1">
            {[0, 1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSceneIndex(s);
                  setIsPlaying(false);
                }}
                className={`rounded px-1.5 py-1 font-mono text-[10px] tabular-nums transition-colors cursor-pointer ${
                  sceneIndex === s
                    ? 'bg-[#124E3F] text-white'
                    : 'bg-[#EFEAE2] text-[#5A544E] hover:text-[#181615]'
                }`}
              >
                0{s + 1}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
