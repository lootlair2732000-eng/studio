import Link from 'next/link';
import { 
  Globe, Brain, Calculator, Languages, 
  BookOpen, Monitor, Newspaper, ChevronRight
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SUBJECTS } from '@/lib/mock-data';

const iconMap: Record<string, any> = {
  Globe, Brain, Calculator, Languages, 
  BookOpen, Monitor, Newspaper
};

export default function SubjectsPage() {
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Mock Test Subjects</h1>
        <p className="text-muted-foreground">Select a category to start your practice session.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SUBJECTS.map((subject) => {
          const Icon = iconMap[subject.icon] || Globe;
          return (
            <Card key={subject.id} className="hover:shadow-lg transition-all group overflow-hidden border-slate-200">
              <CardHeader className="p-6">
                <div className="bg-primary/5 p-4 rounded-2xl w-fit group-hover:bg-primary group-hover:text-white transition-all mb-4">
                  <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <CardTitle className="text-xl mb-1">{subject.name}</CardTitle>
                <CardDescription className="text-sm line-clamp-2">
                  {subject.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex items-center justify-between mt-auto">
                <div className="text-sm font-medium text-slate-500">
                  <span className="text-primary font-bold">{subject.questionCount}+</span> Questions
                </div>
                <Button asChild size="sm">
                  <Link href={`/test/${subject.id}`}>
                    Start Test <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </CardContent>
              <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
