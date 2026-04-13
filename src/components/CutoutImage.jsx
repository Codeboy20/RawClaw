import { useEffect, useState } from "react";

function getBackgroundReference(data, width, height) {
  const samples = [];
  const step = Math.max(1, Math.floor(Math.min(width, height) / 24));

  for (let x = 0; x < width; x += step) {
    samples.push((x + 0 * width) * 4);
    samples.push((x + (height - 1) * width) * 4);
  }

  for (let y = 0; y < height; y += step) {
    samples.push((0 + y * width) * 4);
    samples.push((width - 1 + y * width) * 4);
  }

  const totals = samples.reduce(
    (acc, index) => {
      acc.r += data[index];
      acc.g += data[index + 1];
      acc.b += data[index + 2];
      return acc;
    },
    { r: 0, g: 0, b: 0 },
  );

  const count = Math.max(1, samples.length);

  return {
    r: totals.r / count,
    g: totals.g / count,
    b: totals.b / count,
  };
}

function createCutoutDataUrl(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      const context = canvas.getContext("2d", { willReadFrequently: true });

      if (!context) {
        reject(new Error("Canvas context unavailable"));
        return;
      }

      context.drawImage(image, 0, 0);

      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const { data, width, height } = frame;
      const background = getBackgroundReference(data, width, height);

      for (let index = 0; index < data.length; index += 4) {
        const distance = Math.sqrt(
          (data[index] - background.r) ** 2 +
            (data[index + 1] - background.g) ** 2 +
            (data[index + 2] - background.b) ** 2,
        );

        if (distance < 32) {
          data[index + 3] = 0;
        } else if (distance < 72) {
          data[index + 3] = Math.round(((distance - 32) / 40) * 255);
        }
      }

      context.putImageData(frame, 0, 0);
      resolve(canvas.toDataURL("image/png"));
    };
    image.onerror = reject;
    image.src = src;
  });
}

function CutoutImage({ src, alt, className, mode = "cutout" }) {
  const [cutoutSrc, setCutoutSrc] = useState(src);

  useEffect(() => {
    if (mode === "photo") {
      setCutoutSrc(src);
      return undefined;
    }

    let active = true;

    createCutoutDataUrl(src)
      .then((nextSrc) => {
        if (active) {
          setCutoutSrc(nextSrc);
        }
      })
      .catch(() => {
        if (active) {
          setCutoutSrc(src);
        }
      });

    return () => {
      active = false;
    };
  }, [mode, src]);

  return <img src={cutoutSrc} alt={alt} className={className} />;
}

export default CutoutImage;
