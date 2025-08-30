
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import OutputDisplay from './components/OutputDisplay';
import HexagonIcon from './components/icons/HexagonIcon';
import { editImageWithGemini } from './services/geminiService';
import type { EditImageResult } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [result, setResult] = useState<EditImageResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleSubmit = async () => {
    if (!prompt || !imageFile) {
      setError('Harap berikan prompt dan gambar referensi.');
      return;
    }
    
    setError(null);
    setIsLoading(true);
    setResult(null);

    try {
      const apiResult = await editImageWithGemini(prompt, imageFile);
      setResult(apiResult);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Terjadi kesalahan yang tidak terduga.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-fixed bg-cover bg-center text-white" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/hexellence.png')"}}>
      <div className="min-h-screen bg-black/80 backdrop-blur-sm flex flex-col items-center">
        <Header />
        
        {/* Wrapper to align content to top and push footer down */}
        <div className="w-full flex flex-col items-center p-4 md:p-8 flex-grow">
          <main className="container w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto w-full">
              
              {/* Input Panel */}
              <div className="bg-black/40 p-6 rounded-lg border border-gray-700 shadow-lg shadow-yellow-500/5 backdrop-blur-md flex flex-col">
                <h2 className="text-2xl font-bold text-yellow-400 mb-4 font-orbitron flex items-center gap-2 flex-shrink-0">
                  <HexagonIcon className="w-6 h-6" />
                  MASUKAN
                </h2>
                <div className="space-y-6 flex flex-col flex-grow">
                  <div>
                    <label htmlFor="image-upload" className="block text-sm font-medium text-gray-300 mb-2">1. Gambar Referensi</label>
                    <ImageUploader onImageSelect={handleImageSelect} previewUrl={imagePreview} />
                  </div>
                  <div>
                    <label htmlFor="prompt-input" className="block text-sm font-medium text-gray-300 mb-2">2. Instruksi Pengeditan</label>
                    <textarea
                      id="prompt-input"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="cth., tambahkan helm robot ke kucing, ubah latar belakang menjadi kota siber..."
                      rows={4}
                      className="w-full bg-[#1a1a1a] border-2 border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-all duration-300 placeholder-gray-500"
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={isLoading || !prompt || !imageFile}
                    className="w-full mt-auto flex items-center justify-center gap-3 bg-yellow-400 text-black font-bold py-3 px-6 rounded-md text-lg font-orbitron uppercase tracking-wider hover:bg-yellow-300 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:text-gray-400 transition-all duration-300 transform hover:scale-105 disabled:scale-100"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        MENGHASILKAN...
                      </>
                    ) : 'HASILKAN GAMBAR'}
                  </button>
                </div>
              </div>

              {/* Output Panel */}
              <div className="bg-black/40 p-6 rounded-lg border border-gray-700 shadow-lg shadow-yellow-500/5 backdrop-blur-md flex flex-col">
                <h2 className="text-2xl font-bold text-yellow-400 mb-4 font-orbitron flex items-center gap-2 flex-shrink-0">
                  <HexagonIcon className="w-6 h-6" />
                  KELUARAN
                </h2>
                <div className="flex-grow flex">
                  <OutputDisplay result={result} isLoading={isLoading} error={error} />
                </div>
              </div>

            </div>
          </main>
          <footer className="text-center pt-8 text-xs text-gray-500 mt-auto">
              Didukung oleh Gemini API. Konsep UI terinspirasi oleh Bumblebee.
          </footer>
        </div>
      </div>
    </div>
  );
};

export default App;
