'use client';

import { useState, useCallback, useRef } from 'react';
import { IMAGE_MAX_SIZE, IMAGE_QUALITY } from '@/lib/constants';

interface ImageUploadState {
  base64: string | null;
  preview: string | null;
  mimeType: string;
}

function resizeAndEncode(file: File): Promise<{ base64: string; preview: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        if (width > IMAGE_MAX_SIZE || height > IMAGE_MAX_SIZE) {
          if (width > height) {
            height = Math.round((height * IMAGE_MAX_SIZE) / width);
            width = IMAGE_MAX_SIZE;
          } else {
            width = Math.round((width * IMAGE_MAX_SIZE) / height);
            height = IMAGE_MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', IMAGE_QUALITY);
        const base64 = dataUrl.split(',')[1];

        resolve({
          base64,
          preview: dataUrl,
          mimeType: 'image/jpeg',
        });
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function useImageUpload() {
  const [image, setImage] = useState<ImageUploadState>({
    base64: null,
    preview: null,
    mimeType: 'image/jpeg',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
        const result = await resizeAndEncode(file);
        setImage({
          base64: result.base64,
          preview: result.preview,
          mimeType: result.mimeType,
        });
      } catch {
        console.error('Image processing failed');
      }
    },
    []
  );

  const removeImage = useCallback(() => {
    setImage({ base64: null, preview: null, mimeType: 'image/jpeg' });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  return {
    imageBase64: image.base64,
    imagePreview: image.preview,
    imageMimeType: image.mimeType,
    fileInputRef,
    handleImageSelect,
    removeImage,
    openFilePicker,
  };
}
