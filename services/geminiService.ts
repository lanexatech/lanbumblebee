
import { GoogleGenAI, Modality } from "@google/genai";
import type { EditImageResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<{mimeType: string, data: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        const result = reader.result as string;
        const [mimeType, base64Data] = result.split(';base64,');
        resolve({ mimeType: file.type, data: base64Data });
    };
    reader.onerror = (error) => reject(error);
  });
};


export const editImageWithGemini = async (prompt: string, imageFile: File): Promise<EditImageResult> => {
    try {
        const { mimeType, data: base64ImageData } = await fileToBase64(imageFile);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const result: EditImageResult = { outputImage: null, outputText: null };

        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const mimeType = part.inlineData.mimeType;
                    const base64 = part.inlineData.data;
                    result.outputImage = `data:${mimeType};base64,${base64}`;
                } else if (part.text) {
                    result.outputText = part.text;
                }
            }
        }
        
        if (!result.outputImage) {
            throw new Error("API tidak mengembalikan gambar. Mungkin telah diblokir karena kebijakan keamanan.");
        }

        return result;

    } catch (error) {
        console.error("Error editing image with Gemini:", error);
        if (error instanceof Error) {
            throw new Error(`Gagal mengedit gambar: ${error.message}`);
        }
        throw new Error("Terjadi kesalahan yang tidak diketahui saat mengedit gambar.");
    }
};
