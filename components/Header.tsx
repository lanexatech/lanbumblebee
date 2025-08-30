
import React from 'react';
import HexagonIcon from './icons/HexagonIcon';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-black/50 backdrop-blur-sm p-4 border-b-2 border-yellow-400/50 shadow-lg shadow-yellow-500/10">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <HexagonIcon className="w-8 h-8 text-yellow-400" />
        <h1 className="text-2xl md:text-3xl font-bold text-yellow-400 tracking-wider font-orbitron uppercase">
          Bumblebee Image Editor
        </h1>
        <HexagonIcon className="w-8 h-8 text-yellow-400" />
      </div>
    </header>
  );
};

export default Header;
