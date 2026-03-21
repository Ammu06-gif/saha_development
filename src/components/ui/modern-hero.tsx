import React, { useEffect, useState } from 'react';

export const ModernHero: React.FC = () => {
  const [logoSrc, setLogoSrc] = useState('/hero-bg.png');

  useEffect(() => {
    const image = new Image();
    image.src = '/hero-bg.png';

    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext('2d');
      if (!context) {
        return;
      }

      context.drawImage(image, 0, 0);
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;

      // Remove light neutral pixels to make the logo background transparent.
      for (let index = 0; index < pixels.length; index += 4) {
        const red = pixels[index];
        const green = pixels[index + 1];
        const blue = pixels[index + 2];

        const max = Math.max(red, green, blue);
        const min = Math.min(red, green, blue);
        const chroma = max - min;
        const saturation = max === 0 ? 0 : chroma / max;
        const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;

        if (saturation < 0.09 && luminance > 0.72) {
          pixels[index + 3] = 0;
        }
      }

      context.putImageData(frame, 0, 0);
      setLogoSrc(canvas.toDataURL('image/png'));
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#F9E27D]">
      <div className="relative w-full px-6 lg:px-12">
        <div className="hero-brand-stack mx-auto max-w-5xl text-center flex flex-col items-center justify-center">
          <img
            src={logoSrc}
            alt="SAHA Enterprises"
            className="w-full max-w-[760px] h-auto select-none object-contain hero-logo-image"
            draggable={false}
          />
        </div>
      </div>
    </section>
  );
};

export default ModernHero;
