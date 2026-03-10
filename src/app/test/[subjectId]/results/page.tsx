"use client"

import { use, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Trophy, CheckCircle, XCircle, 
  ArrowLeft, RefreshCcw, Sparkles,
  Info, Lightbulb, BrainCircuit, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSearchParams } from 'next/navigation';
import { SUBJECTS, Question } from '@/lib/mock-data';
import { analyzePerformance, AnalyzePerformanceOutput } from '@/ai/flows/ai-performance-analysis-flow';
import { explainAnswer } from '@/ai/flows/ai-question-explanation';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function ResultsPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = use(params);
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const score = parseInt(searchParams.get('score') || '0');
  const total = parseInt(searchParams.get('total') || '1');
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [aiAnalysis, setAiAnalysis] = useState<AnalyzePerformanceOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isBatchExplaining, setIsBatchExplaining] = useState(false);
  const [explanations, setExplanations] = useState<Record<string, string>>({});
  const [loadingExpl, setLoadingExpl] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedData = sessionStorage.getItem(`test_results_${subjectId}`);
      if (storedData) {
        try {
          const { questions: q, answers: a } = JSON.parse(storedData);
          setQuestions(q);
          setStudentAnswers(a);
        } catch (e) {
          console.error("Failed to parse stored results", e);
        }
      }
    }
  }, [subjectId]);

  const percentage = Math.round((score / total) * 100);
  const subject = SUBJECTS.find(s => s.id === subjectId);

  const handleGetAiAnalysis = async () => {
    if (questions.length === 0) return;
    setIsAnalyzing(true);
    try {
      const questionsData = questions.map(q => ({
        questionText: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        studentAnswer: studentAnswers[q.id] || null,
        isCorrect: studentAnswers[q.id] === q.correctAnswer
      }));

      const result = await analyzePerformance({
        subject: subject?.name || 'General Mock Test',
        score,
        totalQuestions: total,
        questions: questionsData
      });
      setAiAnalysis(result);
      toast({
        title: "विश्लेषण पूर्ण",
        description: "AI ने आपके प्रदर्शन का गहराई से अध्ययन किया है।",
      });
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "विश्लेषण विफल",
        description: "AI वर्तमान में व्यस्त है। कृपया पुनः प्रयास करें।",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const fetchExplanation = useCallback(async (questionId: string) => {
    if (explanations[questionId]) return;
    const q = questions.find(mq => mq.id === questionId);
    if (!q) return;

    setLoadingExpl(prev => ({ ...prev, [questionId]: true }));
    try {
      const res = await explainAnswer({
        question: q.questionText,
        options: q.options,
        correctAnswer: q.correctAnswer,
        studentAnswer: studentAnswers[questionId]
      });
      setExplanations(prev => ({ ...prev, [questionId]: res.explanation }));
    } catch (error) {
      console.error("Explanation failed:", error);
    } finally {
      setLoadingExpl(prev => ({ ...prev, [questionId]: false }));
    }
  }, [questions, studentAnswers, explanations]);

  const handleExplainAllMistakes = async () => {
    const mistakes = questions.filter(q => studentAnswers[q.id] !== q.correctAnswer);
    if (mistakes.length === 0) {
      toast({
        title: "सब कुछ सही!",
        description: "आपने सभी सवालों के सही जवाब दिए हैं।",
      });
      return;
    }

    setIsBatchExplaining(true);
    try {
      for (const q of mistakes) {
        if (!explanations[q.id]) {
          await fetchExplanation(q.id);
        }
      }
    } finally {
      setIsBatchExplaining(false);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/"><ArrowLeft /></Link>
          </Button>
          <h1 className="text-2xl font-bold">मॉक टेस्ट रिजल्ट</h1>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="bg-primary/5 text-primary border-primary/20 gap-2 hover:bg-primary/10 rounded-xl"
            onClick={handleExplainAllMistakes}
            disabled={isBatchExplaining || questions.length === 0}
          >
            {isBatchExplaining ? <Loader2 className="w-4 h-4 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
            गलतियों को AI से समझें
          </Button>
        </div>
      </div>

      <Card className="bg-primary text-white overflow-hidden border-none shadow-xl rounded-3xl">
        <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
          <div className="bg-white/20 p-4 rounded-full backdrop-blur-md">
            <Trophy className="w-12 h-12" />
          </div>
          <div>
            <p className="text-primary-foreground/80 font-medium uppercase tracking-wider text-sm mb-1">आपका स्कोर</p>
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-black">{score}</span>
              <span className="text-2xl text-primary-foreground/60 font-bold">/ {total}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 w-full max-w-sm pt-6 border-t border-white/10">
            <div>
              <p className="text-3xl font-black">{percentage}%</p>
              <p className="text-xs text-primary-foreground/60 font-bold uppercase tracking-widest">प्रतिशत</p>
            </div>
            <div>
              <p className="text-3xl font-black">{percentage >= 70 ? 'उत्कृष्ट' : percentage >= 40 ? 'अच्छा' : 'सुधार की जरूरत'}</p>
              <p className="text-xs text-primary-foreground/60 font-bold uppercase tracking-widest">प्रदर्शन</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI प्रदर्शन विश्लेषण
          </h2>
          {!aiAnalysis && (
            <Button 
              onClick={handleGetAiAnalysis} 
              disabled={isAnalyzing || questions.length === 0} 
              size="sm"
              variant="secondary"
              className="rounded-lg shadow-sm"
            >
              {isAnalyzing ? "विश्लेषण हो रहा है..." : "AI विश्लेषण प्राप्त करें"}
            </Button>
          )}
        </div>

        {aiAnalysis ? (
          <Card className="border-accent/20 bg-accent/5 rounded-2xl overflow-hidden animate-fade-in shadow-inner">
            <CardContent className="p-6 space-y-6">
              <div className="bg-white/50 p-4 rounded-xl border border-accent/10">
                <h4 className="font-bold text-accent mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" /> फीडबैक
                </h4>
                <p className="text-slate-700 leading-relaxed font-medium">{aiAnalysis.overallFeedback}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/50 p-4 rounded-xl border border-red-100">
                  <h4 className="font-bold text-red-600 mb-3 flex items-center gap-2">
                    <XCircle className="w-4 h-4" /> कमजोर विषय
                  </h4>
                  <ul className="space-y-2">
                    {aiAnalysis.weakAreas.map((area, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700 bg-red-50/50 p-2 rounded-lg">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-400" /> {area}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white/50 p-4 rounded-xl border border-green-100">
                  <h4 className="font-bold text-green-600 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> सुधार के सुझाव
                  </h4>
                  <ul className="space-y-2">
                    {aiAnalysis.suggestions.map((sug, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700 bg-green-50/50 p-2 rounded-lg">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400" /> {sug}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : isAnalyzing ? (
          <div className="p-12 flex flex-col items-center gap-4 text-muted-foreground bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <div className="relative">
              <Loader2 className="w-10 h-10 text-primary animate-spin" />
              <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-accent animate-pulse" />
            </div>
            <p className="font-medium">AI आपके जवाबों का गहराई से अध्ययन कर रहा है...</p>
          </div>
        ) : (
          <div className="p-10 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 group hover:bg-white transition-all hover:border-primary/20">
            <BrainCircuit className="w-10 h-10 text-slate-300 mx-auto mb-4 group-hover:text-primary/50 transition-colors" />
            <p className="text-muted-foreground mb-4">AI के साथ अपने प्रदर्शन की गहराई से जांच करें।</p>
            <Button variant="outline" className="rounded-xl border-2" onClick={handleGetAiAnalysis} disabled={questions.length === 0}>
              AI इनसाइट्स अनलॉक करें
            </Button>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">सवालों की समीक्षा</h2>
        <div className="space-y-4">
          {questions.map((q, i) => {
            const studentAns = studentAnswers[q.id];
            const isCorrect = studentAns === q.correctAnswer;
            const isSkipped = !studentAns;

            return (
              <Card key={q.id} className="overflow-hidden border-slate-100 shadow-md hover:shadow-lg transition-all rounded-2xl bg-white">
                <CardHeader className="p-4 bg-slate-50/50 border-b flex flex-row items-center justify-between space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-400 text-sm bg-white px-2 py-0.5 rounded-md border shadow-sm">Q{i + 1}</span>
                    {isSkipped ? (
                       <Badge variant="outline" className="text-slate-500 bg-white">स्किप किया</Badge>
                    ) : isCorrect ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-green-200">सही जवाब</Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200">गलत जवाब</Badge>
                    )}
                  </div>
                  {!explanations[q.id] && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => fetchExplanation(q.id)}
                      disabled={loadingExpl[q.id]}
                      className="text-xs h-8 text-primary hover:bg-primary/5 gap-2 rounded-lg"
                    >
                      {loadingExpl[q.id] ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {loadingExpl[q.id] ? "सोच रहा हूँ..." : "AI से समझें"}
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <p className="font-bold text-lg text-slate-800 leading-relaxed">{q.questionText}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = opt === q.correctAnswer;
                      const isStudentOpt = opt === studentAns;
                      return (
                        <div 
                          key={idx} 
                          className={cn(
                            "p-4 rounded-xl border-2 text-sm transition-all flex items-center gap-3",
                            isCorrectOpt ? "bg-green-50 border-green-200 text-green-800 font-bold shadow-sm" :
                            isStudentOpt && !isCorrect ? "bg-red-50 border-red-200 text-red-800" :
                            "bg-white border-slate-100 text-slate-600"
                          )}
                        >
                          <span className={cn(
                            "w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-black font-mono border",
                            isCorrectOpt ? "bg-green-100 border-green-300" : "bg-slate-50 border-slate-200"
                          )}>
                            {String.fromCharCode(65+idx)}
                          </span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  {/* AI Detailed personalized explanation */}
                  {(explanations[q.id] || q.explanation) && (
                    <div className="mt-4 space-y-3">
                      {q.explanation && !explanations[q.id] && (
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-3">
                          <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">बेसिक व्याख्या</p>
                            <p className="text-sm text-slate-700 leading-relaxed">
                              {q.explanation}
                            </p>
                          </div>
                        </div>
                      )}

                      {explanations[q.id] && (
                        <div className="p-5 bg-primary/5 rounded-2xl border border-primary/10 animate-fade-in shadow-sm relative overflow-hidden group">
                          <div className="absolute top-0 right-0 p-8 bg-primary/5 -rotate-12 translate-x-4 translate-y--4 rounded-full pointer-events-none" />
                          <div className="flex items-center gap-2 mb-3 text-primary relative z-10">
                            <BrainCircuit className="w-5 h-5" />
                            <span className="text-xs font-black uppercase tracking-widest">AI स्मार्ट ट्यूटर</span>
                          </div>
                          <p className="text-sm text-slate-800 leading-relaxed relative z-10 font-medium">
                            {explanations[q.id]}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="flex flex-col sm:flex-row gap-4 pt-8 pb-12">
        <Button variant="outline" size="lg" className="flex-1 rounded-2xl h-14 font-bold border-2" asChild>
          <Link href={`/test/${subjectId}`}><RefreshCcw className="w-4 h-4 mr-2" /> दोबारा टेस्ट दें</Link>
        </Button>
        <Button size="lg" className="flex-1 rounded-2xl h-14 font-bold shadow-lg text-lg" asChild>
          <Link href="/">होम पर जाएं</Link>
        </Button>
      </div>
    </div>
  );
}
