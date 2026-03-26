import { useEffect, useState } from 'react';

const IntroSplash = ({ onDone }: { onDone: () => void }) => {
  const [phase, setPhase] = useState<'visible' | 'fading'>('visible');

  useEffect(() => {
    const fade = setTimeout(() => setPhase('fading'), 1600);
    const done = setTimeout(() => onDone(), 2200);
    return () => { clearTimeout(fade); clearTimeout(done); };
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-background"
      style={{
        transition: 'opacity 0.6s ease',
        opacity: phase === 'fading' ? 0 : 1,
        pointerEvents: phase === 'fading' ? 'none' : 'all',
      }}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Monogram */}
        <div className="relative flex items-center justify-center">
          <div
            className="absolute rounded-full"
            style={{
              width: 100, height: 100,
              background: 'conic-gradient(from 0deg, #3b82f6, #6366f1, #3b82f6)',
              animation: 'spin-glow 2s linear infinite',
              filter: 'blur(6px)',
              opacity: 0.7,
            }}
          />
          <div className="relative w-20 h-20 rounded-full bg-background border border-primary/30 flex items-center justify-center z-10">
            <span
              className="font-display font-black text-2xl"
              style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              AO
            </span>
          </div>
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="font-display font-bold text-xl text-foreground tracking-widest">ANSH OJHA</p>
          <p className="font-mono text-xs text-primary/60 tracking-[0.3em] mt-1">PORTFOLIO</p>
        </div>

        {/* Loading bar */}
        <div className="w-48 h-[1px] bg-border overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary"
            style={{ animation: 'load-bar 1.5s ease-out forwards' }}
          />
        </div>
      </div>

      <style>{`
        @keyframes spin-glow { to { transform: rotate(360deg); } }
        @keyframes load-bar { from { width: 0%; } to { width: 100%; } }
      `}</style>
    </div>
  );
};

export default IntroSplash;
