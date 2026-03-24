'use client';

import { useHandGesture } from '@/hooks/useHandGesture';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useEffect, useState, useRef } from 'react';
import { Volume2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
export default function PracticePage() {
  const { videoRef, canvasRef, isInitialized, prediction, fps, landmarks } = useHandGesture();
  const [targetLetter, setTargetLetter] = useState<string>('');
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const lastSpokenLetterRef = useRef<string>('');
  const lastSpokenTimeRef = useRef<number>(0);
  const lastProcessedPredictionRef = useRef<string>('');
  const supabase = createClient();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
    }
  }, []);

  useEffect(() => {
    // Check if letter is provided in URL query params
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const letterParam = urlParams.get('letter');
      if (letterParam && letterParam.length === 1 && /[A-Za-z]/.test(letterParam)) {
        setTargetLetter(letterParam.toUpperCase());
      } else {
        // Generate random target letter if no specific letter requested
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        setTargetLetter(letters[Math.floor(Math.random() * letters.length)]);
      }
    }
  }, []);

  useEffect(() => {
    if (prediction && prediction.letter && prediction.confidence > 0.7) {
      const currentLetter = prediction.letter;
      const currentTime = Date.now();
      const timeSinceLastSpoken = currentTime - lastSpokenTimeRef.current;
      
      // Create a unique key for this prediction (using letter only, not confidence)
      // This prevents processing the same letter multiple times
      const predictionKey = currentLetter;
      
      // Only process if this is a new letter prediction
      if (predictionKey !== lastProcessedPredictionRef.current) {
        lastProcessedPredictionRef.current = predictionKey;
        
        // Check if correct
        if (currentLetter === targetLetter) {
          setCorrectCount((prev) => prev + 1);
          setShowSuccess(true);
          
          // Only speak when the letter is correct (happy feedback)
          // And only if we haven't spoken this letter recently
          if (
            currentLetter !== lastSpokenLetterRef.current &&
            timeSinceLastSpoken > 2000
          ) {
            if (synthRef.current && currentLetter) {
              // Cancel any ongoing speech
              synthRef.current.cancel();
              
              const utterance = new SpeechSynthesisUtterance(currentLetter);
              utterance.rate = 0.8;
              synthRef.current.speak(utterance);
              
              lastSpokenLetterRef.current = currentLetter;
              lastSpokenTimeRef.current = currentTime;
            }
          }
          
          setTimeout(() => {
            setShowSuccess(false);
            // Reset spoken letter when target changes
            lastSpokenLetterRef.current = '';
            lastProcessedPredictionRef.current = '';
            const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            setTargetLetter(letters[Math.floor(Math.random() * letters.length)]);
          }, 2000);
        }
        
        // Increment attempt count and save
        setAttemptCount((prev) => prev + 1);

        // Save to database
        const saveSession = async () => {
          const { data: { user } } = await supabase.auth.getUser();
          if (user) {
            await supabase.from('practice_sessions').insert({
              user_id: user.id,
              letter: currentLetter,
              confidence: prediction.confidence,
              is_correct: currentLetter === targetLetter,
            });
          }
        };
        saveSession();
      }
    }
  }, [prediction, targetLetter, supabase]);

  const handleNewTarget = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    setTargetLetter(letters[Math.floor(Math.random() * letters.length)]);
  };

  const accuracy = attemptCount > 0 ? ((correctCount / attemptCount) * 100).toFixed(1) : '0';

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Practice Mode</h1>
        <p className="text-muted-foreground mb-8">
          Use your webcam to practice ASL letters. Show the target letter with your hand!
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Camera Feed */}
          <Card>
            <CardHeader>
              <CardTitle>Camera Feed</CardTitle>
              <CardDescription>
                Position your hand in front of the camera
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-cover"
                  autoPlay
                  playsInline
                  muted
                />
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full"
                  width={1280}
                  height={720}
                />
                {!isInitialized && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                    <p>Initializing camera...</p>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Badge variant="outline">FPS: {fps}</Badge>
                {prediction && (
                  <div className="flex items-center gap-2">
                    <Badge variant={prediction.confidence > 0.7 ? 'default' : 'secondary'}>
                      {prediction.letter} ({Math.round(prediction.confidence * 100)}%)
                    </Badge>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Stats and Target */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Target Letter</CardTitle>
                <CardDescription>Show this letter with your hand</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <motion.div
                    key={targetLetter}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-9xl font-bold text-primary mb-4"
                  >
                    {targetLetter}
                  </motion.div>
                  <Button onClick={handleNewTarget} variant="outline">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    New Letter
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Correct:</span>
                  <Badge variant="default">{correctCount}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Attempts:</span>
                  <Badge variant="secondary">{attemptCount}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Accuracy:</span>
                  <Badge variant="outline">{accuracy}%</Badge>
                </div>
              </CardContent>
            </Card>

            {prediction && prediction.letter && (
              <Card>
                <CardHeader>
                  <CardTitle>Current Prediction</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-6xl font-bold mb-2">{prediction.letter}</div>
                    <div className="text-sm text-muted-foreground">
                      Confidence: {Math.round(prediction.confidence * 100)}%
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
            >
              <div className="bg-primary text-primary-foreground rounded-full p-8 flex flex-col items-center gap-4">
                <CheckCircle2 className="h-16 w-16" />
                <div className="text-2xl font-bold">Good Job!</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

