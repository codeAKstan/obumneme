import React from 'react';

export const AwwwardsBadge: React.FC = () => {
  return (
    <div className="fixed left-0 top-20 z-40 hidden md:block">
      <a
        href="https://github.com/codeAKstan"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col items-center bg-white text-black text-[10px] font-bold tracking-wider py-3 px-1.5 rounded-r-md shadow-2xl transition-all duration-300 hover:translate-x-1"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span className="text-[12px] font-black mb-1">OA.</span>
        <span className="opacity-80 group-hover:opacity-100 font-mono">CODEAKSTAN</span>
      </a>
    </div>
  );
};
