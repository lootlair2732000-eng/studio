"use client"

import { useState, useEffect, use, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ChevronLeft, ChevronRight, Clock, 
  CheckCircle2, Sparkles, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { SUBJECTS, Question, MOCK_QUESTIONS } from '@/lib/mock-data';
import { getMockTestQuestions } from '@/services/question-service';
import { useFirebase, useUser } from '@/firebase';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const QUESTIONS_PER_TEST = 20;

export default function TestPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = use(params);
  const router = useRouter();
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const { user, isUserLoading: isAuthLoading } = useUser();
  const subject = SUBJECTS.find(s => s.id === subjectId);
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(25 * 60); 
  const [isMounted, setIsMounted] = useState(false);
  const [isAiGenerated, setIsAiGenerated] = useState(false);

  const initialized = useRef(false);

  useEffect(() => {
    setIsMounted(true);
    if (initialized.current || isAuthLoading || !firestore) return;
    initialized.current = true;

    async function initTest() {
      setIsLoading(true);
      try {
        if (user) {
          // Professional DB-backed unique question selection
          const fetchedQuestions = await getMockTestQuestions(
            firestore,
            user.uid,
            subjectId,
            subject?.name || 'General Knowledge'
          );
          setQuestions(fetchedQuestions);
          setIsAiGenerated(fetchedQuestions.some(q => (q as any).isGenerated));
        } else {
          // Guest mode: Use localStorage to track seen questions locally
          const guestHistoryKey = `guest_seen_${subjectId}`;
          const seenIdsJson = localStorage.getItem(guestHistoryKey);
          const seenIds = new Set<string>(seenIdsJson ? JSON.parse(seenIdsJson) : []);
          
          let pool = MOCK_QUESTIONS.filter(q => q.subjectId === subjectId);
          let available = pool.filter(q => !seenIds.has(q.id));
          
          if (available.length < QUESTIONS_PER_TEST && pool.length > 0) {
            // Reset guest history if all local mock questions are seen
            seenIds.clear();
            available = pool;
            localStorage.removeItem(guestHistoryKey);
          }

          const shuffled = [...available].sort(() => Math.random() - 0.5).slice(0, QUESTIONS_PER_TEST);
          
          if (shuffled.length === 0) {
            throw new Error("No questions available");
          }

          // Update guest seen history
          const updatedSeen = Array.from(seenIds);
          shuffled.forEach(q => updatedSeen.push(q.id));
          localStorage.setItem(guestHistoryKey, JSON.stringify(updatedSeen));

          setQuestions(shuffled);
        }
      } catch (error: any) {
        console.error("Test initialization error:", error);
        toast({
          variant: "destructive",
          title: "Error loading test",
          description: "Could not retrieve questions. Please try again later."
        });
        router.push('/subjects');
      } finally {
        setIsLoading(false);
      }
    }

    initTest();
  }, [subjectId, subject?.name, firestore, user, isAuthLoading, router, toast]);

  const handleFinish = useCallback(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(`test_results_${subjectId}`, JSON.stringify({
        questions,
        answers,
      }));
    }
    
    const score = questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctAnswer ? 1 : 0);
    }, 0);
    
    router.push(`/test/${subjectId}/results?score=${score}&total=${questions.length}`);
  }, [questions, answers, router, subjectId]);

  useEffect(() => {
    if (isLoading || !isMounted) return;
    if (timeLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isLoading, isMounted, handleFinish]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option: string) => {
    if (questions.length === 0) return;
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

  if (isLoading || !isMounted || isAuthLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-6">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-800">नया मॉक टेस्ट तैयार हो रहा है</h2>
          <p className="text-muted-foreground max-w-sm">
            हम आपके लिए ताज़ा और यूनीक प्रश्न तैयार कर रहे हैं...
          </p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="font-bold text-sm md:text-base truncate">
              {subject?.name || 'मॉक टेस्ट'}
            </h1>
            <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-muted-foreground">
              {isAiGenerated ? (
                <>
                  <Sparkles className="w-3 h-3 text-accent" />
                  AI पावर्ड - यूनिक प्रश्न
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3 h-3 text-green-500" />
                  वेरिफाइड प्रश्न सेट
                </>
              )}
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
        </div>
      </header>

      <div className="w-full h-1 bg-slate-200">
        <div 
          className="h-full bg-primary transition-all duration-300" 
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex-1 overflow-auto p-4 md:p-8 flex flex-col items-center">
        <div className="max-w-3xl w-full space-y-6">
          <div className="flex flex-wrap gap-2 mb-4 bg-white p-3 rounded-xl border shadow-sm overflow-x-auto">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIdx(i)}
                className={cn(
                  "w-8 h-8 shrink-0 rounded-lg text-xs font-bold transition-all flex items-center justify-center border",
                  i === currentIdx ? "bg-primary text-white border-primary shadow-md scale-110" : 
                  answers[questions[i].id] ? "bg-green-100 text-green-700 border-green-200" :
                  "bg-white text-slate-500 border-slate-200 hover:border-primary/50"
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {currentQuestion ? (
            <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white">
              <CardContent className="p-6 md:p-10 space-y-8">
                <div className="flex justify-between items-start gap-4">
                  <Badge variant="secondary" className="bg-primary/5 text-primary">
                    प्रश्न {currentIdx + 1} / {questions.length}
                  </Badge>
                </div>

                <div className="space-y-6">
                  <h2 className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-800">
                    {currentQuestion.questionText}
                  </h2>

                  <div className="grid grid-cols-1 gap-4">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = answers[currentQuestion.id] === option;
                      const optionLabel = String.fromCharCode(65 + idx);
                      
                      return (
                        <button
                          key={idx}
                          onClick={() => handleOptionSelect(option)}
                          className={cn(
                            "w-full text-left p-4 md:p-5 rounded-2xl border-2 transition-all flex items-center gap-4 group",
                            isSelected 
                              ? "border-primary bg-primary/5 shadow-md" 
                              : "border-slate-100 bg-slate-50/50 hover:border-primary/30"
                          )}
                        >
                          <span className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm border-2 transition-colors",
                            isSelected 
                              ? "bg-primary text-white border-primary" 
                              : "bg-white text-slate-400 border-slate-200"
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
          ) : (
            <div className="p-12 text-center text-muted-foreground bg-white rounded-3xl border border-dashed">
              इस विषय के लिए प्रश्न लोड नहीं हो सके। कृपया रिफ्रेश करें।
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-4">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="flex-1 md:flex-none md:min-w-[140px] rounded-xl"
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> पिछला
            </Button>
            
            {currentIdx === questions.length - 1 ? (
              <Button 
                size="lg" 
                onClick={handleFinish}
                className="flex-1 md:flex-none md:min-w-[140px] bg-primary rounded-xl shadow-lg"
              >
                सबमिट करें <CheckCircle2 className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                size="lg" 
                onClick={handleNext}
                className="flex-1 md:flex-none md:min-w-[140px] rounded-xl shadow-md"
              >
                अगला <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
