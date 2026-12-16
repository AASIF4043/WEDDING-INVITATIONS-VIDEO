import React from 'react';

interface HeaderProps {
  onDownloadPdf: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onDownloadPdf }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#181615] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#124E3F]"
        >
          Noor &amp; Crown
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5A544E]"
        >
          <a
            href="#customizer"
            className="hover:text-[#181615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Customizer
          </a>
          <a
            href="#vault"
            className="hover:text-[#181615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Prompt Vault
          </a>
          <a
            href="#manual"
            className="hover:text-[#181615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            User Guide
          </a>
          <a
            href="#marketplace"
            className="hover:text-[#181615] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Marketplace Kit
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onDownloadPdf}
            className="rounded-lg bg-[#124E3F] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[#0D3A2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124E3F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Download PDF Manual
          </button>
        </div>
      </div>
    </header>
  );
};
