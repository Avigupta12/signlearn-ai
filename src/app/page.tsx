import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Play,
  BookOpen,
  Target,
  Award,
  Users,
  Zap,
  Sparkles,
  Shield,
  Camera,
} from "lucide-react";

export default function Home() {
  const stats = [
    { value: "120+", label: "Interactive lessons", accent: "Alphabet to daily phrases" },
    { value: "4K+", label: "Active learners", accent: "Across 40+ countries" },
    { value: "98%", label: "Accuracy score", accent: "AI gesture detection" },
  ];

  const heroHighlights = [
    {
      icon: Sparkles,
      title: "Guided AI feedback",
      description: "Instant tips to refine every motion and facial cue.",
    },
    {
      icon: Shield,
      title: "Confidence tracking",
      description: "Smart milestones keep you on pace for mastery.",
    },
    {
      icon: Camera,
      title: "Camera-ready setup",
      description: "Optimized calibration for any lighting or device.",
    },
  ];

  const workflow = [
    {
      icon: BookOpen,
      title: "Learn",
      description: "Follow story-driven lessons covering alphabet, words, and dialogue.",
    },
    {
      icon: Play,
      title: "Practice",
      description: "Use your webcam for hands-on drills with live corrections.",
    },
    {
      icon: Target,
      title: "Track Progress",
      description: "Unlock targets, streaks, and pro tips tailored to your goals.",
    },
  ];

  const features = [
    {
      icon: Zap,
      title: "Real-Time Recognition",
      description: "MediaPipe + TensorFlow.js deliver instant gesture detection.",
    },
    {
      icon: Award,
      title: "Achievement System",
      description: "Earn badges, streaks, and certificates as you advance.",
    },
    {
      icon: Users,
      title: "Personalized Learning",
      description: "Adaptive lesson paths match your pace and style.",
    },
  ];

  return (
    <div className="flex flex-col gap-20 pb-24">
      <section className="container mx-auto px-4">
      <div className="glass-panel no-hover-lift relative overflow-hidden rounded-[32px] px-6 py-20 sm:px-10 lg:px-16">

          <div className="hero-aurora" />
          <div className="hero-grid" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[3fr,2fr]">
            <div className="space-y-8 text-center lg:text-left">
              <span className="pulse-pill inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-medium text-foreground/80 dark:text-foreground">
                <Sparkles className="h-4 w-4 text-primary" />
                Fresh AI pronunciation coach
              </span>
              <div className="space-y-6">
                <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
                  Learn Sign Language with{" "}
                  <span className="gradient-text">AI-Powered</span> Practice
                </h1>
                <p className="text-lg text-muted-foreground sm:text-xl">
                  Master American Sign Language with interactive stories, live gesture recognition,
                  and progress insights designed for visual learners.
                </p>
              </div>
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link href="/lessons">
                  <Button size="lg" className="text-lg px-8 shadow-2xl shadow-primary/30 cursor-pointer bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] ">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Start Learning
                  </Button>
                </Link>
                <Link href="/practice">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 backdrop-blur-md cursor-pointer bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] "
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Try Practice Mode
                  </Button>
                </Link>
              </div>
              <div className="grid gap-4 text-left sm:grid-cols-3 ">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-background/60 p-4 shadow-sm transition hover:-translate-y-1 hover:border-white/30"
                  >
                    <p className="text-3xl font-semibold">{stat.value}</p>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <p className="text-xs text-muted-foreground/80">{stat.accent}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative flex flex-col gap-4">
              <div className="float-slow absolute inset-x-6 -top-6 h-32 rounded-full bg-gradient-to-r from-primary/20 via-transparent to-primary/10 blur-3xl" />
              {heroHighlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="relative overflow-hidden rounded-2xl border border-white/15 bg-background/80 p-6 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-white/40"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/5 opacity-0 transition duration-500 hover:opacity-100" />
                  <div className="relative flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-lg font-semibold">{title}</p>
                      <p className="text-sm text-muted-foreground">{description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="space-y-4 text-center">
          <p className="text-primary font-semibold tracking-wide uppercase">Flow</p>
          <h2 className="text-3xl font-bold sm:text-4xl">How Angika AI Works</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Every session combines guided lessons, kinetic practice, and actionable insights so you never guess what to study next.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {workflow.map(({ icon: Icon, title, description }) => (
            <div key={title} className="glass-panel rounded-3xl p-6 text-left">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{description}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="glass-panel relative overflow-hidden rounded-[32px] px-6 py-16 sm:px-10">
          <div className="hero-grid opacity-40" />
          <div className="relative space-y-4 text-center">
            <p className="text-primary font-semibold tracking-wide uppercase">Toolkit</p>
            <h2 className="text-3xl font-bold sm:text-4xl">Features that Keep You Motivated</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Intelligent guidance, gamified milestones, and delightful visuals combine to make every gesture click.
            </p>
          </div>
          <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <Card
                key={title}
                className="group border-white/10 bg-background/70 p-1 transition hover:-translate-y-2 hover:border-white/30"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" />
                    </span>
                    <CardTitle className="text-xl">{title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-r from-[hsl(var(--gradient-start)/0.3)] via-[hsl(var(--gradient-mid)/0.25)] to-[hsl(var(--gradient-end)/0.3)] px-6 py-20 text-center sm:px-12">
          <div className="absolute inset-0 opacity-40">
            <div className="hero-grid" />
          </div>
          <div className="relative space-y-6">
            <h2 className="text-4xl font-bold">Ready to Start Learning?</h2>
            <p className="text-xl text-white/80">
              Join thousands of learners mastering sign language with AI coaching tailored to you.
            </p>
            <Link href="/signup">
<Button
  size="lg"
  className="
    text-lg px-10 cursor-pointer 
    bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] 
    text-white 
    hover:opacity-90
  "
>
  Get Started Free
</Button>

            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
