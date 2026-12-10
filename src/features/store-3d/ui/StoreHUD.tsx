'use client';

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  Compass,
  Gamepad2,
  LayoutGrid,
  MapPin,
  Receipt,
  X,
} from 'lucide-react';
import { useViewMode } from '@/components/layout/ViewModeProvider';
import {
  FAST_TRAVEL_ZONES,
  INTERACTABLES,
  OBSTACLES,
} from '@/features/store-3d/engine/storeLayout';
import { useStore3D } from '@/features/store-3d/store';
import { cn } from '@/lib/utils';

function VirtualThumbstick() {
  const knobRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const centerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const maxRadius = 32;

  const updateStick = (clientX: number, clientY: number) => {
    const dx = clientX - centerRef.current.x;
    const dy = clientY - centerRef.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);

    const nx = dist > 0 ? Math.cos(angle) * (clamped / maxRadius) : 0;
    const ny = dist > 0 ? Math.sin(angle) * (clamped / maxRadius) : 0;

    const { sim } = useStore3D.getState();
    sim.stickX = nx;
    sim.stickZ = ny;

    if (knobRef.current) {
      knobRef.current.style.transform = `translate3d(${nx * maxRadius}px, ${
        ny * maxRadius
      }px, 0)`;
    }
  };

  const resetStick = () => {
    draggingRef.current = false;
    const { sim } = useStore3D.getState();
    sim.stickX = 0;
    sim.stickZ = 0;
    if (knobRef.current) {
      knobRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    centerRef.current = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    draggingRef.current = true;
    updateStick(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    updateStick(e.clientX, e.clientY);
  };

  return (
    <div
      role="application"
      aria-label="Virtual movement thumbstick"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={resetStick}
      onPointerCancel={resetStick}
      className="relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-slate-300/90 bg-white/80 shadow-lg backdrop-blur-md"
    >
      <div className="pointer-events-none h-12 w-12 rounded-full border border-slate-300/80" />
      <div
        ref={knobRef}
        className="pointer-events-none absolute h-9 w-9 rounded-full border-2 border-amber-500 bg-slate-800 shadow-md"
      />
    </div>
  );
}

function StoreMiniMap() {
  const playerDotRef = useRef<SVGCircleElement>(null);
  const fastTravel = useStore3D((s) => s.fastTravel);
  const toggleMiniMap = useStore3D((s) => s.toggleMiniMap);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const { sim } = useStore3D.getState();
      if (playerDotRef.current) {
        const cx = ((sim.x + 11) / 22) * 220;
        const cy = ((sim.z + 9) / 18) * 180;
        playerDotRef.current.setAttribute('cx', cx.toFixed(1));
        playerDotRef.current.setAttribute('cy', cy.toFixed(1));
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="absolute left-0 top-full z-30 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl border border-slate-300 bg-white/95 p-3 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
          Floor Plan &amp; Fast Travel
        </span>
        <button
          type="button"
          onClick={toggleMiniMap}
          aria-label="Close floor map"
          className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <svg
        viewBox="0 0 220 180"
        className="mt-2.5 w-full rounded-lg border border-slate-200 bg-[#f8fafc]"
        aria-label="Concept store mini-map"
      >
        {OBSTACLES.map((obs) => {
          const x = ((obs.minX + 11) / 22) * 220;
          const y = ((obs.minZ + 9) / 18) * 180;
          const w = ((obs.maxX - obs.minX) / 22) * 220;
          const h = ((obs.maxZ - obs.minZ) / 18) * 180;
          return (
            <rect
              key={obs.id}
              x={x}
              y={y}
              width={w}
              height={h}
              rx={2}
              fill="#cbd5e1"
              stroke="#64748b"
              strokeWidth={1}
            />
          );
        })}

        <circle
          ref={playerDotRef}
          cx={110}
          cy={158}
          r={5}
          fill="#d97706"
          stroke="#ffffff"
          strokeWidth={1.5}
        />
      </svg>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        {FAST_TRAVEL_ZONES.map((zone) => (
          <button
            key={zone.id}
            type="button"
            onClick={() => fastTravel(zone.x, zone.z, zone.rotY)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-left text-[11px] font-medium text-slate-700 transition hover:border-amber-500 hover:bg-amber-50 hover:text-amber-900"
          >
            <MapPin className="h-3 w-3 shrink-0 text-amber-600" />
            <span className="truncate">{zone.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function StoreHUD() {
  const { setViewMode } = useViewMode();
  const activeZone = useStore3D((s) => s.activeZone);
  const nearbyStationId = useStore3D((s) => s.nearbyStationId);
  const activeModal = useStore3D((s) => s.activeModal);
  const showMiniMap = useStore3D((s) => s.showMiniMap);
  const showThumbstick = useStore3D((s) => s.showThumbstick);
  const toggleMiniMap = useStore3D((s) => s.toggleMiniMap);
  const toggleThumbstick = useStore3D((s) => s.toggleThumbstick);
  const setShowThumbstick = useStore3D((s) => s.setShowThumbstick);
  const openStationModal = useStore3D((s) => s.openStationModal);
  const openCheckout = useStore3D((s) => s.openCheckout);

  const [isMobileLayout, setIsMobileLayout] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const coarse =
        window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
      const narrow = window.innerWidth < 768;
      return coarse || narrow;
    };

    const mobile = checkViewport();
    setIsMobileLayout(mobile);
    if (mobile) {
      setShowThumbstick(true);
    }

    const onResize = () => {
      setIsMobileLayout(checkViewport());
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [setShowThumbstick]);

  const nearbyStation = nearbyStationId
    ? INTERACTABLES.find((s) => s.id === nearbyStationId) ?? null
    : null;

  return (
    <div className="no-print pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-5">
      {/* Top Row */}
      <div className="flex items-start justify-between gap-2">
        {/* Top-left: Zone indicator + Fast-Travel Mini-Map */}
        <div className="pointer-events-auto relative flex flex-col items-start">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-slate-300/90 bg-white/85 px-3 py-1.5 shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="font-mono text-xs font-semibold text-slate-800">
                {activeZone}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleMiniMap}
              aria-expanded={showMiniMap}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md transition',
                showMiniMap
                  ? 'border-amber-500 bg-amber-50/95 text-amber-900'
                  : 'border-slate-300/90 bg-white/85 text-slate-700 hover:border-slate-400 hover:bg-white'
              )}
            >
              <Compass className="h-3.5 w-3.5 text-amber-600" />
              <span className="hidden sm:inline">Store Map</span>
              <span className="sm:hidden">Map</span>
            </button>
          </div>

          {showMiniMap && <StoreMiniMap />}
        </div>

        {/* Top-right: Quick Receipt + Classic View Toggle */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => openCheckout('receipt')}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300/90 bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-md transition hover:border-slate-400 hover:bg-white sm:inline-flex"
          >
            <Receipt className="h-3.5 w-3.5 text-slate-600" />
            Receipt
          </button>

          <button
            type="button"
            onClick={() => setViewMode('classic')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-300 bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition hover:bg-slate-800"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-amber-400" />
            Classic View
          </button>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="relative flex items-end justify-between gap-3">
        {/* Bottom-left: Subtle desktop controls hint */}
        <div className="hidden rounded-xl border border-slate-300/90 bg-white/85 px-3 py-1.5 font-mono text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur-md md:block">
          WASD / Arrows · Click floor · E Inspect
        </div>
        <div className="md:hidden" aria-hidden="true" />

        {/* Contextual Proximity Prompt */}
        {nearbyStation && !activeModal && (
          <div className="pointer-events-auto absolute bottom-0 left-0 max-w-[calc(100vw-8.75rem)] md:left-1/2 md:max-w-lg md:-translate-x-1/2">
            <button
              type="button"
              data-testid="proximity-inspect-pill"
              onClick={() => openStationModal(nearbyStation.id)}
              className={cn(
                'flex max-w-full items-center gap-2 rounded-full border border-amber-500 bg-slate-900 px-4 text-xs font-semibold text-white shadow-xl transition hover:bg-amber-600 active:scale-[0.98]',
                isMobileLayout ? 'min-h-[44px] py-2' : 'py-2'
              )}
            >
              {isMobileLayout ? (
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-amber-400" />
              ) : (
                <kbd className="shrink-0 rounded border border-slate-600 bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-amber-400">
                  E
                </kbd>
              )}
              <span className="truncate">
                {isMobileLayout
                  ? `Tap to Inspect · ${nearbyStation.label}`
                  : `Inspect · ${nearbyStation.label}`}
              </span>
            </button>
          </div>
        )}

        {/* Bottom-right: Right-Hand Virtual Thumbstick */}
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          {showThumbstick && <VirtualThumbstick />}
          <button
            type="button"
            onClick={toggleThumbstick}
            aria-pressed={showThumbstick}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md transition',
              showThumbstick
                ? 'border-amber-500 bg-amber-50/95 text-amber-900'
                : 'border-slate-300/90 bg-white/85 text-slate-700 hover:border-slate-400 hover:bg-white'
            )}
          >
            <Gamepad2 className="h-3.5 w-3.5 text-amber-600" />
            <span>{showThumbstick ? 'Hide Stick' : 'Thumbstick'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
