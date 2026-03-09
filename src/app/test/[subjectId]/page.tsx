"use client"

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronLeft, ChevronRight, Clock, 
  Flag, AlertCircle, CheckCircle2,
  Sparkles, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { SUBJECTS, MOCK_QUESTIONS, Question } from '@/lib/mock-data';
import { generateQuestions } from '@/ai/flows/generate-questions-flow';
import { cn } from '@/lib/utils';

export default function TestPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = use(params);
  const router = useRouter();
  const subject = SUBJECTS.find(s => s.id === subjectId);
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    async function initTest() {
      setIsLoading(true);
      try {
        // Try generating AI questions
        const result = await generateQuestions({
          subject: subject?.name || 'General Knowledge',
          subjectId: subjectId,
          count: 10,
          difficulty: 'medium'
        });
        
        if (result && result.questions && result.questions.length > 0) {
          setQuestions(result.questions as Question[]);
        } else {
          throw new Error('No AI questions returned');
        }
      } catch (error) {
        console.error("AI Generation failed or not configured, falling back to static questions:", error);
        // Fallback to static mock questions
        const filtered = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
        setQuestions(filtered.length > 0 ? filtered : MOCK_QUESTIONS);
      } finally {
        setIsLoading(false);
      }
    }

    initTest();
  }, [subjectId, subject?.name]);

  useEffect(() => {
    if (isLoading) return;
    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isLoading]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option: string) => {
    if (isSubmitted || questions.length === 0) return;
    setAnswers(prev => ({
      ...prev,
      [questions[currentIdx].id]: option
    }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleFinish = () => {
    const score = questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    
    router.push(`/test/${subjectId}/results?score=${score}&total=${questions.length}&answers=${encodeURIComponent(JSON.stringify(answers))}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-6">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-primary animate-spin" />
          <Sparkles className="w-6 h-6 text-accent absolute top-0 right-0 animate-bounce" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">Setting up your Mock Test</h2>
          <p className="text-muted-foreground max-w-sm">
            Our AI is generating a unique set of {subject?.name} questions in Hindi just for you...
          </p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Test Header */}
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="font-bold text-sm md:text-base truncate max-w-[150px] md:max-w-none">
              {subject?.name || 'Mock Test'}
            </h1>
            <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-muted-foreground">
              <Sparkles className="w-3 h-3 text-accent" />
              AI Generated Session
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className={cn(
            "flex items-center gap-1.5 font-mono font-bold px-3 py-1.5 rounded-full border shadow-inner",
            timeLeft < 60 ? "bg-red-50 text-red-600 border-red-200" : "bg-slate-50 border-slate-200"
          )}>
            <Clock className="w-4 h-4" />
            {formatTime(timeLeft)}
          </div>
          <Button size="sm" onClick={handleFinish} className="hidden sm:flex shadow-md">
            Finish Test
          </Button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-slate-200">
        <div 
          className="h-full bg-primary transition-all duration-300 shadow-[0_0_10px_rgba(var(--primary),0.5)]" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 overflow-auto p-4 md:p-8 flex flex-col items-center">
        <div className="max-w-3xl w-full space-y-6">
          {/* Question Navigator */}
          <div className="flex flex-wrap gap-2 mb-4 bg-white p-3 rounded-xl border shadow-sm">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "w-8 h-8 rounded-lg text-xs font-bold transition-all flex items-center justify-center border",
                  i === currentIdx ? "bg-primary text-white border-primary shadow-md scale-110" : 
                  answers[questions[i].id] ? "bg-green-100 text-green-700 border-green-200" :
                  "bg-white text-slate-500 border-slate-200 hover:border-primary/50"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white">
            <CardContent className="p-6 md:p-10 space-y-8">
              <div className="flex justify-between items-start gap-4">
                <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                  Question {currentIdx + 1} of {questions.length}
                </Badge>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 transition-colors">
                    <Flag className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-800">
                  {currentQuestion?.questionText}
                </h2>

                <div className="grid grid-cols-1 gap-4">
                  {currentQuestion?.options.map((option, idx) => {
                    const isSelected = answers[currentQuestion.id] === option;
                    const optionLabel = String.fromCharCode(65 + idx);
                    
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(option)}
                        className={cn(
                          "w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all flex items-center gap-4 group",
                          isSelected 
                            ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/20" 
                            : "border-slate-100 bg-slate-50/50 hover:border-primary/30 hover:bg-white hover:shadow-sm"
                        )}
                      >
                        <span className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border-2 transition-colors",
                          isSelected 
                            ? "bg-primary text-white border-primary" 
                            : "bg-white text-slate-400 border-slate-200 group-hover:border-primary/30"
                        )}>
                          {optionLabel}
                        </span>
                        <span className={cn(
                          "flex-1 text-base md:text-lg font-medium",
                          isSelected ? "text-primary" : "text-slate-700"
                        )}>
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex items-center justify-between gap-4 pt-4">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="flex-1 md:flex-none md:min-w-[140px] rounded-xl"
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Previous
            </Button>
            
            <div className="hidden md:flex gap-2">
              <Button variant="ghost" className="text-muted-foreground rounded-xl">Mark for Review</Button>
              <Button variant="ghost" className="text-muted-foreground rounded-xl" onClick={() => {
                setAnswers(prev => {
                  const newAns = {...prev};
                  delete newAns[currentQuestion.id];
                  return newAns;
                });
              }}>Clear Response</Button>
            </div>

            {currentIdx === questions.length - 1 ? (
              <Button 
                size="lg" 
                onClick={handleFinish}
                className="flex-1 md:flex-none md:min-w-[140px] bg-primary rounded-xl shadow-lg hover:shadow-primary/20"
              >
                Finish Test <CheckCircle2 className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                size="lg" 
                onClick={handleNext}
                className="flex-1 md:flex-none md:min-w-[140px] rounded-xl shadow-md"
              >
                Next <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Footer */}
      <footer className="md:hidden bg-white border-t p-2 flex justify-around sticky bottom-0 z-30 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <Button variant="ghost" size="sm" className="text-xs flex flex-col h-auto gap-1">
          <Flag className="w-4 h-4" /> Review
        </Button>
        <Button 
          variant="ghost" 
          size="sm" 
          className="text-xs flex flex-col h-auto gap-1 text-primary" 
          onClick={handleFinish}
        >
          <CheckCircle2 className="w-4 h-4" /> Submit
        </Button>
      </footer>
    </div>
  );
}
