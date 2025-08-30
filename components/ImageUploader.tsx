
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  previewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, previewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const baseClasses = "w-full aspect-square rounded-lg flex items-center justify-center cursor-pointer transition-colors duration-300 relative overflow-hidden group";
  const conditionalClasses = previewUrl 
    ? "" // No background or border when image is present
    : "bg-[#1a1a1a] border-2 border-gray-600 hover:border-yellow-400";

  return (
    <div 
      className={`${baseClasses} ${conditionalClasses}`}
      onClick={handleClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {previewUrl ? (
        <img src={previewUrl} alt="Pratinjau" className="w-full h-full object-contain" />
      ) : (
        <div className="text-center text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="mt-2 font-semibold">Klik untuk mengunggah gambar referensi</p>
          <p className="text-sm text-gray-500">PNG, JPG, WEBP</p>
        </div>
      )}
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-yellow-400 font-bold text-lg">{previewUrl ? 'Ubah Gambar' : 'Pilih Gambar'}</p>
      </div>
    </div>
  );
};

export default ImageUploader;
