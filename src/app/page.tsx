import Link from 'next/link';
import { 
  Globe, Brain, Calculator, Languages, 
  BookOpen, Monitor, Newspaper, 
  ShieldCheck, Library, TrainFront, Users,
  Zap, Clock, Trophy, ArrowRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SUBJECTS, EXAM_CATEGORIES } from '@/lib/mock-data';

const iconMap: Record<string, any> = {
  Globe, Brain, Calculator, Languages, 
  BookOpen, Monitor, Newspaper, 
  ShieldCheck, Library, TrainFront, Users
};

export default function Home() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Hero Header */}
      <section className="space-y-4">
        <div className="bg-primary text-white p-6 md:p-10 rounded-2xl shadow-xl overflow-hidden relative">
          <div className="relative z-10 space-y-4 max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Prepare Smart. <br />Achieve Your Dream Job.
            </h1>
            <p className="text-primary-foreground/90 text-lg">
              High-quality mock tests tailored for Indian government competitive exams.
            </p>
            <div className="flex gap-3">
              <Button size="lg" variant="secondary" className="font-semibold" asChild>
                <Link href="/subjects">Start Mock Test</Link>
              </Button>
            </div>
          </div>
          <Zap className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
        </div>
      </section>

      {/* Daily Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="border-none shadow-md bg-white">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="bg-accent/10 p-3 rounded-full text-accent">
              <Clock className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">Daily Quiz</h3>
              <p className="text-sm text-muted-foreground">15 Questions • 10 Mins</p>
            </div>
            <Button size="sm" variant="outline">Play</Button>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-md bg-white">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-orange-600">
              <Newspaper className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">Current Affairs</h3>
              <p className="text-sm text-muted-foreground">Updated for Today</p>
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link href="/subjects/current-affairs">Read</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md bg-white">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full text-green-600">
              <Trophy className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">Live Challenge</h3>
              <p className="text-sm text-muted-foreground">Join 1.2k others</p>
            </div>
            <Button size="sm" variant="outline">Join</Button>
          </CardContent>
        </Card>
      </section>

      {/* Subject Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Explore Subjects</h2>
          <Button variant="link" className="text-primary font-semibold" asChild>
             <Link href="/subjects">View All <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {SUBJECTS.map((subject) => {
            const Icon = iconMap[subject.icon] || Globe;
            return (
              <Link key={subject.id} href={`/test/${subject.id}`}>
                <Card className="hover:border-primary/50 transition-all cursor-pointer group h-full">
                  <CardHeader className="p-4 space-y-3">
                    <div className="bg-muted p-3 rounded-xl w-fit group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base group-hover:text-primary transition-colors">
                        {subject.name}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {subject.questionCount}+ Questions
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Exam Categories */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Exam Previous Year Questions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXAM_CATEGORIES.map((exam) => {
            const Icon = iconMap[exam.icon] || Library;
            return (
              <Link key={exam.id} href={`/exams/${exam.id}`}>
                <Card className="hover:shadow-lg transition-all cursor-pointer bg-white">
                  <CardContent className="p-6 flex items-center gap-4">
                    <Icon className="w-8 h-8 text-accent" />
                    <div>
                      <h3 className="font-bold text-lg">{exam.name}</h3>
                      <p className="text-sm text-muted-foreground">PYQ Papers</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
