
import React from 'react';

interface ImageModalProps {
  imageUrl: string;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    const mimeType = imageUrl.split(';')[0].split(':')[1];
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `bumblebee-generated-image.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-[#1a1a1a] p-4 rounded-lg shadow-2xl shadow-yellow-500/20 max-w-4xl max-h-[90vh] flex flex-col gap-4 border border-yellow-400/30"
        onClick={stopPropagation}
      >
        <img 
          src={imageUrl} 
          alt="Keluaran yang Dihasilkan" 
          className="max-w-full max-h-[calc(90vh-120px)] object-contain rounded-md" 
        />
        <div className="flex justify-center items-center gap-4 mt-2">
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-2 bg-yellow-400 text-black font-bold py-2 px-5 rounded-md text-base font-orbitron uppercase tracking-wider hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Unduh
            </button>
            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 bg-gray-700 text-white font-bold py-2 px-5 rounded-md text-base hover:bg-gray-600 transition-all duration-300"
              aria-label="Tutup"
            >
              Tutup
            </button>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
