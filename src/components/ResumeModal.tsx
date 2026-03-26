import { useEffect } from 'react';

const ResumeModal = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative z-10 w-full max-w-4xl h-[90vh] flex flex-col clip-futuristic bg-card border border-primary/30 shadow-[0_0_60px_hsl(174,100%,50%,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <p className="font-display text-sm font-bold text-foreground">Resume Preview</p>
            <p className="font-mono text-xs text-foreground/40">Ansh_Ojha_Resume.pdf</p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Ansh_Ojha_Resume.pdf"
              className="clip-btn px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-display text-xs uppercase tracking-widest hover:shadow-[0_0_20px_hsl(174,100%,50%,0.3)] transition-all duration-300 flex items-center gap-2"
            >
              <span>Download</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
            </a>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-foreground/50 hover:text-foreground border border-border hover:border-primary/40 transition-colors duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-hidden">
          <iframe
            src="/resume.pdf#toolbar=0"
            className="w-full h-full"
            title="Resume Preview"
          />
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
