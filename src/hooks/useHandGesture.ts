'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { GesturePrediction } from '@/types';

// MediaPipe Hands will be dynamically imported

// Simple ASL letter classifier (placeholder - in production, load a trained model)
const ASL_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function useHandGesture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handsRef = useRef<any>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [prediction, setPrediction] = useState<GesturePrediction | null>(null);
  const [fps, setFps] = useState(0);
  const [landmarks, setLandmarks] = useState<any[]>([]);
  const frameCountRef = useRef(0);
  const lastFpsUpdateRef = useRef(Date.now());

  // Simple gesture classifier based on hand landmarks
  const classifyGesture = useCallback((landmarks: any[]): GesturePrediction => {
    if (!landmarks || landmarks.length === 0) {
      return { letter: '', confidence: 0 };
    }

    // Extract key points for classification
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const middleTip = landmarks[12];
    const ringTip = landmarks[16];
    const pinkyTip = landmarks[20];
    const wrist = landmarks[0];

    // Simple rule-based classifier (replace with trained model)
    let letter = '';
    let confidence = 0;

    // A: Fist (all fingers closed)
    const allFingersClosed = 
      indexTip.y > landmarks[6].y &&
      middleTip.y > landmarks[10].y &&
      ringTip.y > landmarks[14].y &&
      pinkyTip.y > landmarks[18].y;
    
    if (allFingersClosed) {
      letter = 'A';
      confidence = 0.85;
    }
    // B: All fingers extended
    else if (
      indexTip.y < landmarks[6].y &&
      middleTip.y < landmarks[10].y &&
      ringTip.y < landmarks[14].y &&
      pinkyTip.y < landmarks[18].y &&
      thumbTip.x < wrist.x
    ) {
      letter = 'B';
      confidence = 0.80;
    }
    // C: Curved hand
    else if (
      indexTip.y < landmarks[6].y &&
      middleTip.y < landmarks[10].y &&
      ringTip.y < landmarks[14].y &&
      pinkyTip.y < landmarks[18].y &&
      Math.abs(indexTip.x - pinkyTip.x) < 0.1
    ) {
      letter = 'C';
      confidence = 0.75;
    }
    // I: Only pinky extended
    else if (
      indexTip.y > landmarks[6].y &&
      middleTip.y > landmarks[10].y &&
      ringTip.y > landmarks[14].y &&
      pinkyTip.y < landmarks[18].y
    ) {
      letter = 'I';
      confidence = 0.70;
    }
    // L: Index and thumb extended
    else if (
      indexTip.y < landmarks[6].y &&
      middleTip.y > landmarks[10].y &&
      ringTip.y > landmarks[14].y &&
      pinkyTip.y > landmarks[18].y &&
      thumbTip.x < wrist.x
    ) {
      letter = 'L';
      confidence = 0.75;
    }
    // Default: Random letter for demo (replace with actual model)
    else {
      const randomLetter = ASL_LETTERS[Math.floor(Math.random() * ASL_LETTERS.length)];
      letter = randomLetter;
      confidence = 0.5;
    }

    return { letter, confidence };
  }, []);

  const onResults = useCallback((results: any) => {
    if (!canvasRef.current || !videoRef.current) return;

    const canvasCtx = canvasRef.current.getContext('2d');
    if (!canvasCtx) return;

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    canvasCtx.drawImage(results.image, 0, 0, canvasRef.current.width, canvasRef.current.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
      const handLandmarks = results.multiHandLandmarks[0];
      setLandmarks(handLandmarks);

      // Draw landmarks
      for (const landmarks of results.multiHandLandmarks) {
        canvasCtx.fillStyle = '#00FF00';
        canvasCtx.strokeStyle = '#00FF00';
        canvasCtx.lineWidth = 2;

        for (const landmark of landmarks) {
          const x = landmark.x * canvasRef.current.width;
          const y = landmark.y * canvasRef.current.height;
          canvasCtx.beginPath();
          canvasCtx.arc(x, y, 5, 0, 2 * Math.PI);
          canvasCtx.fill();
        }

        // Draw connections
        const connections = [
          [0, 1, 2, 3, 4], // Thumb
          [0, 5, 6, 7, 8], // Index
          [0, 9, 10, 11, 12], // Middle
          [0, 13, 14, 15, 16], // Ring
          [0, 17, 18, 19, 20], // Pinky
        ];

        for (const connection of connections) {
          for (let i = 0; i < connection.length - 1; i++) {
            const start = landmarks[connection[i]];
            const end = landmarks[connection[i + 1]];
            canvasCtx.beginPath();
            canvasCtx.moveTo(start.x * canvasRef.current.width, start.y * canvasRef.current.height);
            canvasCtx.lineTo(end.x * canvasRef.current.width, end.y * canvasRef.current.height);
            canvasCtx.stroke();
          }
        }
      }

      // Classify gesture
      const prediction = classifyGesture(handLandmarks);
      setPrediction(prediction);
    } else {
      setLandmarks([]);
      setPrediction(null);
    }

    // Update FPS
    frameCountRef.current++;
    const now = Date.now();
    if (now - lastFpsUpdateRef.current >= 1000) {
      setFps(frameCountRef.current);
      frameCountRef.current = 0;
      lastFpsUpdateRef.current = now;
    }

    canvasCtx.restore();
  }, [classifyGesture]);

  useEffect(() => {
    if (!videoRef.current || !canvasRef.current || typeof window === 'undefined') return;

    const initializeCamera = async () => {
      try {
        // Check if we're in a browser environment
        if (typeof window === 'undefined' || typeof navigator === 'undefined') {
          console.error('Not running in browser environment');
          return;
        }

        // Check if mediaDevices is available
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          console.error('Camera access not available. Make sure you are using HTTPS or localhost.');
          return;
        }

        // Dynamically import MediaPipe Hands
        const mediapipeHands = await import('@mediapipe/hands');
        const HandsClass = (mediapipeHands as any).Hands || (mediapipeHands as any).default?.Hands;
        
        if (!HandsClass) {
          console.error('MediaPipe Hands not available');
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: 1280, height: 720 },
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
        }

        const hands = new HandsClass({
          locateFile: (file: string) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
          },
        });

        hands.setOptions({
          maxNumHands: 1,
          modelComplexity: 1,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5,
        });

        hands.onResults(onResults);
        handsRef.current = hands;

        const processFrame = async () => {
          if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
            await hands.send({ image: videoRef.current });
          }
          requestAnimationFrame(processFrame);
        };

        if (videoRef.current) {
          videoRef.current.onloadedmetadata = () => {
            setIsInitialized(true);
            processFrame();
          };
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
      }
    };

    initializeCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (handsRef.current) {
        handsRef.current.close();
      }
    };
  }, [onResults]);

  return {
    videoRef,
    canvasRef,
    isInitialized,
    prediction,
    fps,
    landmarks,
  };
}

