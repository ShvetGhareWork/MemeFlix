import { useEffect, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';

// Load models from public directory
const MODEL_URL = '/models';

export const useFaceDetection = (
  videoRef: React.RefObject<HTMLVideoElement>,
  isCameraReady: boolean
) => {
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detection, setDetection] = useState<faceapi.WithFaceExpressions<{ detection: faceapi.FaceDetection }> | null>(null);

  useEffect(() => {
    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
      } catch (err) {
        console.error('Failed to load face-api models:', err);
      }
    };
    loadModels();
  }, []);

  useEffect(() => {
    if (!isCameraReady || !modelsLoaded || !videoRef.current) return;

    const intervalId: ReturnType<typeof setInterval> = setInterval(() => {
        detect();
    }, 500);

    const detect = async () => {
      if (!videoRef.current) return;

      // Ensure video is playing and has dimensions
      if (videoRef.current.paused || videoRef.current.ended || !videoRef.current.videoWidth) return;

      const result = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (result) {
        setDetection(result);
      }
    };

    return () => clearInterval(intervalId);
  }, [isCameraReady, modelsLoaded, videoRef]);

  return { modelsLoaded, detection };
};
