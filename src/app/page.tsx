
import Link from 'next/link';
import { 
  Globe, Brain, Calculator, Languages, 
  BookOpen, Monitor, Newspaper, 
  ShieldCheck, Library, TrainFront, Users,
  Zap, Clock, Trophy, ArrowRight, Sparkles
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
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Hero Header */}
      <section className="space-y-4">
        <div className="bg-primary text-white p-6 md:p-10 rounded-3xl shadow-xl overflow-hidden relative">
          <div className="relative z-10 space-y-4 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Prepare Smart. <br />Achieve Your Dream Job.
            </h1>
            <p className="text-primary-foreground/90 text-lg">
              High-quality mock tests tailored for Indian government competitive exams.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" variant="secondary" className="font-semibold rounded-xl" asChild>
                <Link href="/subjects">Start Mock Test</Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl" asChild>
                <Link href="/daily-quiz">Take Daily Quiz</Link>
              </Button>
            </div>
          </div>
          <Zap className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
          <Sparkles className="absolute top-10 right-20 w-12 h-12 text-white/20" />
        </div>
      </section>

      {/* Daily Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-none shadow-lg bg-white rounded-3xl overflow-hidden group hover:scale-[1.02] transition-transform">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-primary/10 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
              <Clock className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Daily Quiz</h3>
              <p className="text-sm text-muted-foreground">15 Questions • 10 Mins</p>
            </div>
            <Button size="sm" variant="outline" className="rounded-xl" asChild>
              <Link href="/daily-quiz">Play Now</Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-lg bg-white rounded-3xl overflow-hidden group hover:scale-[1.02] transition-transform">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Newspaper className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Current Affairs</h3>
              <p className="text-sm text-muted-foreground">Latest Daily Updates</p>
            </div>
            <Button size="sm" variant="outline" className="rounded-xl" asChild>
              <Link href="/current-affairs">Read More</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg bg-white rounded-3xl overflow-hidden group hover:scale-[1.02] transition-transform">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <Trophy className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg">Live Challenge</h3>
              <p className="text-sm text-muted-foreground">Compete with Others</p>
            </div>
            <Button size="sm" variant="outline" className="rounded-xl" asChild>
              <Link href="/challenges">Join Battle</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Subject Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Explore Subjects</h2>
          <Button variant="link" className="text-primary font-bold" asChild>
             <Link href="/subjects">View All <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {SUBJECTS.map((subject) => {
            const Icon = iconMap[subject.icon] || Globe;
            return (
              <Link key={subject.id} href={`/test/${subject.id}`}>
                <Card className="hover:border-primary/50 transition-all cursor-pointer group h-full rounded-2xl overflow-hidden">
                  <CardHeader className="p-4 space-y-3">
                    <div className="bg-muted p-4 rounded-2xl w-fit group-hover:bg-primary/10 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-base group-hover:text-primary transition-colors">
                        {subject.name}
                      </CardTitle>
                      <CardDescription className="text-[10px] font-bold uppercase tracking-wider">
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
        <h2 className="text-2xl font-bold">Previous Year Papers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXAM_CATEGORIES.map((exam) => {
            const Icon = iconMap[exam.icon] || Library;
            return (
              <Link key={exam.id} href={`/exams/${exam.id}`}>
                <Card className="hover:shadow-lg transition-all cursor-pointer bg-white rounded-2xl border-none shadow-md">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="bg-accent/10 p-3 rounded-xl">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{exam.name}</h3>
                      <p className="text-xs text-muted-foreground font-bold uppercase">PYQ Exam Series</p>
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
