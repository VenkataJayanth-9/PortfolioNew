import { SiteConfig } from '@/lib/types';

export default function Footer({ config }: { config: SiteConfig }) {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-[#0F0F1A] border-t border-[#1E1E35]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-[#00D9FF] to-[#7B2FFF] flex items-center justify-center font-display font-bold text-xs text-[#0A0A0F]">
            VJ
          </div>
          <span className="text-[#505070] text-sm font-mono">
            © {new Date().getFullYear()} {config.name}. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-[#505070] font-mono">
          <span>Built with</span>
          <span className="text-[#FF6B35]">♥</span>
          <span>using Next.js</span>
        </div>
      </div>
    </footer>
  );
}
