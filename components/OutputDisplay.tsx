
import React, { useState } from 'react';
import type { EditImageResult } from '../types';
import ImageModal from './ImageModal';

interface OutputDisplayProps {
  result: EditImageResult | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
    <p className="text-yellow-400 font-orbitron animate-pulse">AUTOBOTS, BERUBAH DAN LUNCURKAN...</p>
    <p className="text-sm text-gray-400">Menghasilkan mahakarya Anda...</p>
  </div>
);

const OutputDisplay: React.FC<OutputDisplayProps> = ({ result, isLoading, error }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    if (result?.outputImage) {
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return (
        <div className="text-center text-red-400 p-4 bg-red-900/50 rounded-lg">
          <p className="font-bold font-orbitron">KESALAHAN</p>
          <p>{error}</p>
        </div>
      );
    }

    if (result?.outputImage) {
      return (
        <>
          <div 
            className="w-full h-full flex flex-col gap-4 group cursor-pointer"
            onClick={handleOpenModal}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpenModal()}
            aria-label="Perbesar gambar yang dihasilkan"
          >
            <div className="w-full flex-1 min-h-0 relative">
              <img src={result.outputImage} alt="Generated" className="w-full h-full object-cover rounded-md" />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md">
                <p className="text-yellow-400 font-bold text-lg font-orbitron uppercase">Klik untuk Memperbesar</p>
              </div>
            </div>
            {result.outputText && (
              <p className="text-center text-gray-300 bg-black/30 p-2 rounded-md text-sm italic">
                {result.outputText}
              </p>
            )}
          </div>
          {isModalOpen && <ImageModal imageUrl={result.outputImage} onClose={handleCloseModal} />}
        </>
      );
    }

    return (
      <div className="text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="http://www.w3.org/2000/svg" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <p className="mt-2 font-semibold">Gambar yang dihasilkan akan muncul di sini</p>
      </div>
    );
  };

  return (
    <div className="w-full aspect-square bg-[#1a1a1a] border-2 border-gray-800 rounded-lg flex items-center justify-center p-4 relative overflow-hidden shadow-inner shadow-black/50">
      {renderContent()}
    </div>
  );
};

export default OutputDisplay;
