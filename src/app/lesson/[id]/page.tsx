'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Play, Camera } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Lesson } from '@/types';

export default function LessonDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        const { data, error } = await supabase
          .from('lessons')
          .select('*')
          .eq('id', params.id)
          .single();

        if (error) throw error;
        setLesson(data);
      } catch (error) {
        console.error('Error fetching lesson:', error);
        // Fallback data
        setLesson({
          id: params.id as string,
          title: 'ASL Alphabet',
          description: 'Learn all 26 letters of the alphabet in American Sign Language',
          category: 'alphabet',
          difficulty: 'beginner',
          order: 1,
          content: [
            {
              id: '1',
              sign: 'A',
              description: 'Make a fist with your thumb across your fingers',
              image_url: '',
            },
            {
              id: '2',
              sign: 'B',
              description: 'Extend all fingers straight up, thumb tucked in',
              image_url: '',
            },
          ],
          created_at: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchLesson();
    }
  }, [params.id, supabase]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading lesson...</div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Lesson not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link href="/lessons">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Lessons
        </Button>
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{lesson.title}</h1>
        <p className="text-muted-foreground text-lg">{lesson.description}</p>
      </div>

      {lesson.video_url && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Video Tutorial</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <Play className="h-16 w-16 text-muted-foreground" />
              <p className="ml-4 text-muted-foreground">Video player would go here</p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6 mb-8">
        <h2 className="text-2xl font-bold">Lesson Content</h2>
        {lesson.category === 'alphabet' ? (
          <div>
            <p className="text-muted-foreground mb-6">
              Click on any letter to start practicing that specific sign
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
              {Array.from({ length: 26 }, (_, i) => {
                const letter = String.fromCharCode(65 + i); // A-Z
                const descriptions: { [key: string]: string } = {
                  'A': 'Make a fist with your thumb across your fingers',
                  'B': 'Extend all fingers straight up, thumb tucked in',
                  'C': 'Form a C shape with your hand',
                  'D': 'Point index finger up, other fingers closed',
                  'E': 'All fingers bent, thumb across fingers',
                  'F': 'Index and thumb form a circle, other fingers extended',
                  'G': 'Point index finger to the side',
                  'H': 'Index and middle fingers extended side by side',
                  'I': 'Only pinky finger extended',
                  'J': 'I sign with a downward motion',
                  'K': 'Index and middle fingers form a V, thumb extended',
                  'L': 'Index finger and thumb form an L shape',
                  'M': 'Three fingers (thumb, index, middle) tucked in',
                  'N': 'Index and middle fingers tucked, thumb across',
                  'O': 'Form an O shape with all fingers',
                  'P': 'Index and middle fingers form a P shape',
                  'Q': 'Index and thumb form a circle, other fingers down',
                  'R': 'Index and middle fingers cross',
                  'S': 'Make a fist with thumb across fingers',
                  'T': 'Thumb tucked between index and middle fingers',
                  'U': 'Index and middle fingers extended together',
                  'V': 'Index and middle fingers form a V',
                  'W': 'Three fingers (index, middle, ring) extended',
                  'X': 'Index finger bent, other fingers closed',
                  'Y': 'Thumb and pinky extended, other fingers closed',
                  'Z': 'Draw a Z shape in the air with index finger',
                };
                return (
                  <Link
                    key={letter}
                    href={`/practice?letter=${letter}`}
                    className="block"
                  >
                    <Card className="cursor-pointer hover:bg-primary/5 transition-colors h-full flex flex-col items-center justify-center p-4">
                      <CardContent className="text-center p-0">
                        <div className="text-4xl font-bold mb-2">{letter}</div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {descriptions[letter] || 'Click to practice'}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        ) : lesson.content && lesson.content.length > 0 ? (
          lesson.content.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle className="text-3xl">{item.sign}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              {item.image_url && (
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Image: {item.sign}</p>
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No content available for this lesson yet.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex gap-4">
        <Link href="/practice" className="flex-1">
          <Button className="w-full" size="lg">
            <Camera className="mr-2 h-5 w-5" />
            Practice Now
          </Button>
        </Link>
      </div>
    </div>
  );
}

