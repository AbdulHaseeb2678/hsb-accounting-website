import { useState, useEffect } from 'react';

const useTransparentImage = (imagePath) => {
  const [transparentUrl, setTransparentUrl] = useState(null);

  useEffect(() => {
    if (!imagePath) return;
    
    // Reset state for new image paths
    setTransparentUrl(null); 

    const img = new Image();
    img.src = imagePath;
    img.crossOrigin = "Anonymous";

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;

        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Make background colors (high RGB values) transparent
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];

          if (r > 240 && g > 240 && b > 240) {
            data[i + 3] = 0; 
          }
        }

        ctx.putImageData(imageData, 0, 0);
        setTransparentUrl(canvas.toDataURL('image/png'));
      } catch (e) {
        console.error("Error processing image for transparency:", e);
        // Fallback to original path if processing fails
        setTransparentUrl(imagePath); 
      }
    };
    
    // Handle image load failure
    img.onerror = () => {
      console.warn("Could not load image. Using original path as fallback.");
      setTransparentUrl(imagePath);
    };

  }, [imagePath]);

  return transparentUrl;
};

export default useTransparentImage;