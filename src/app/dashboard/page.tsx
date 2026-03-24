'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { createClient } from '@/lib/supabase/client';
import { UserProgress, PracticeSession } from '@/types';
import { Flame, Target, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        // Fetch user progress
        const { data: progressData, error: progressError } = await supabase
          .from('user_progress')
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (progressError && progressError.code !== 'PGRST116') {
          throw progressError;
        }

        if (progressData) {
          setProgress(progressData);
        } else {
          // Create initial progress
          const newProgress = {
            user_id: user.id,
            daily_streak: 0,
            total_attempts: 0,
            total_correct: 0,
            accuracy: 0,
            last_practice_date: new Date().toISOString(),
            badges: [],
          };
          const { data: created } = await supabase
            .from('user_progress')
            .insert(newProgress)
            .select()
            .single();
          if (created) setProgress(created);
        }

        // Fetch recent sessions
        const { data: sessionsData } = await supabase
          .from('practice_sessions')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(30);

        if (sessionsData) {
          setSessions(sessionsData);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [supabase]);

  // Process sessions for chart
  const chartData = sessions.reduce((acc: any[], session) => {
    const date = new Date(session.created_at).toLocaleDateString();
    const existing = acc.find((item) => item.date === date);
    if (existing) {
      existing.attempts += 1;
      if (session.is_correct) existing.correct += 1;
    } else {
      acc.push({
        date,
        attempts: 1,
        correct: session.is_correct ? 1 : 0,
      });
    }
    return acc;
  }, []).slice(-7).reverse();

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading dashboard...</div>
      </div>
    );
  }

  const accuracy = progress?.accuracy || 0;
  const streak = progress?.daily_streak || 0;
  const totalAttempts = progress?.total_attempts || 0;
  const totalCorrect = progress?.total_correct || 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
      <p className="text-muted-foreground mb-8">Track your learning progress</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Streak</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{streak}</div>
            <p className="text-xs text-muted-foreground">days in a row</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{accuracy.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">overall accuracy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Attempts</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAttempts}</div>
            <p className="text-xs text-muted-foreground">practice sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Correct</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCorrect}</div>
            <p className="text-xs text-muted-foreground">correct signs</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Progress Chart</CardTitle>
            <CardDescription>Your practice activity over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="attempts" stroke="#8884d8" name="Attempts" />
                <Line type="monotone" dataKey="correct" stroke="#82ca9d" name="Correct" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Your achievements</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {progress?.badges && progress.badges.length > 0 ? (
                progress.badges.map((badge) => (
                  <Badge key={badge} variant="default">
                    {badge}
                  </Badge>
                ))
              ) : (
                <p className="text-muted-foreground">No badges yet. Keep practicing!</p>
              )}
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm">Beginner</span>
                <Badge variant={totalAttempts >= 10 ? 'default' : 'outline'}>Beginner</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Learner</span>
                <Badge variant={totalAttempts >= 50 ? 'default' : 'outline'}>Learner</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Pro</span>
                <Badge variant={totalAttempts >= 100 ? 'default' : 'outline'}>Pro</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Practice Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          {sessions.length > 0 ? (
            <div className="space-y-2">
              {sessions.slice(0, 10).map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-2 border rounded"
                >
                  <div>
                    <span className="font-bold text-lg">{session.letter}</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      {new Date(session.created_at).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={session.is_correct ? 'default' : 'secondary'}>
                      {session.is_correct ? 'Correct' : 'Incorrect'}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(session.confidence * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">No practice sessions yet. Start practicing!</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

