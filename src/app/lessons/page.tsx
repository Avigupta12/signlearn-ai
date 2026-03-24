'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, BookOpen, MessageSquare } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Lesson } from '@/types';

export default function LessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const { data, error } = await supabase
          .from('lessons')
          .select('*')
          .order('order', { ascending: true });

        if (error) throw error;
        setLessons(data || []);
      } catch (error) {
        console.error('Error fetching lessons:', error);
        // Fallback data for demo
        setLessons([
          {
            id: '1',
            title: 'ASL Alphabet',
            description: 'Learn all 26 letters of the alphabet in American Sign Language',
            category: 'alphabet',
            difficulty: 'beginner',
            order: 1,
            content: [],
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            title: 'Basic Words',
            description: 'Essential everyday words and phrases',
            category: 'words',
            difficulty: 'beginner',
            order: 2,
            content: [],
            created_at: new Date().toISOString(),
          },
          {
            id: '3',
            title: 'Common Phrases',
            description: 'Learn useful phrases for conversations',
            category: 'phrases',
            difficulty: 'intermediate',
            order: 3,
            content: [],
            created_at: new Date().toISOString(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, [supabase]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'alphabet':
        return <BookOpen className="h-6 w-6" />;
      case 'words':
        return <MessageSquare className="h-6 w-6" />;
      case 'phrases':
        return <MessageSquare className="h-6 w-6" />;
      default:
        return <BookOpen className="h-6 w-6" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'default';
      case 'intermediate':
        return 'secondary';
      case 'advanced':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading lessons...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">Lessons</h1>
      <p className="text-muted-foreground mb-8">
        Explore interactive lessons to master American Sign Language
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <Card key={lesson.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {getCategoryIcon(lesson.category)}
                </div>
                <Badge variant={getDifficultyColor(lesson.difficulty) as any}>
                  {lesson.difficulty}
                </Badge>
              </div>
              <CardTitle>{lesson.title}</CardTitle>
              <CardDescription>{lesson.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
              <Link href={`/lesson/${lesson.id}`} className="w-full">
                <Button className="w-full">
                  <Play className="mr-2 h-4 w-4" />
                  Start Lesson
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {lessons.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No lessons available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}

