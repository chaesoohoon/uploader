
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-7 bg-red-600 rounded flex items-center justify-center">
          <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold tracking-tight">Studio<span className="text-red-600">AI</span></h1>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-sm font-medium hover:text-red-500 transition-colors">가이드</button>
        <button className="px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-full text-sm font-medium transition-colors">
          로그인
        </button>
      </div>
    </header>
  );
};

export default Header;
