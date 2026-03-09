
"use client"

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Trophy, CheckCircle, XCircle, 
  ArrowLeft, RefreshCcw, Sparkles,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useSearchParams } from 'next/navigation';
import { SUBJECTS, Question } from '@/lib/mock-data';
import { analyzePerformance, AnalyzePerformanceOutput } from '@/ai/flows/ai-performance-analysis-flow';
import { explainAnswer } from '@/ai/flows/ai-question-explanation';
import { cn } from '@/lib/utils';

export default function ResultsPage({ params }: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = use(params);
  const searchParams = useSearchParams();
  const score = parseInt(searchParams.get('score') || '0');
  const total = parseInt(searchParams.get('total') || '1');
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [aiAnalysis, setAiAnalysis] = useState<AnalyzePerformanceOutput | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [explanations, setExplanations] = useState<Record<string, string>>({});
  const [loadingExpl, setLoadingExpl] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const questionsJson = searchParams.get('questions');
    const answersJson = searchParams.get('answers');
    
    if (questionsJson) {
      try {
        setQuestions(JSON.parse(decodeURIComponent(questionsJson)));
      } catch (e) {
        console.error("Failed to parse questions", e);
      }
    }
    
    if (answersJson) {
      try {
        setStudentAnswers(JSON.parse(decodeURIComponent(answersJson)));
      } catch (e) {
        console.error("Failed to parse answers", e);
      }
    }
  }, [searchParams]);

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
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const fetchExplanation = async (questionId: string) => {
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
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/"><ArrowLeft /></Link>
        </Button>
        <h1 className="text-2xl font-bold">Test Results</h1>
      </div>

      <Card className="bg-primary text-white overflow-hidden border-none shadow-xl">
        <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
          <div className="bg-white/20 p-4 rounded-full">
            <Trophy className="w-12 h-12" />
          </div>
          <div>
            <p className="text-primary-foreground/80 font-medium uppercase tracking-wider text-sm mb-1">Your Score</p>
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-bold">{score}</span>
              <span className="text-2xl text-primary-foreground/60">/ {total}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 w-full max-w-sm pt-4 border-t border-white/10">
            <div>
              <p className="text-3xl font-bold">{percentage}%</p>
              <p className="text-xs text-primary-foreground/60">Percentage</p>
            </div>
            <div>
              <p className="text-3xl font-bold">{percentage >= 70 ? 'Excellent' : percentage >= 40 ? 'Good' : 'Needs Work'}</p>
              <p className="text-xs text-primary-foreground/60">Performance</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            AI Performance Analysis
          </h2>
          {!aiAnalysis && (
            <Button onClick={handleGetAiAnalysis} disabled={isAnalyzing || questions.length === 0} size="sm">
              {isAnalyzing ? "Analyzing..." : "Generate Analysis"}
            </Button>
          )}
        </div>

        {aiAnalysis ? (
          <Card className="border-accent/20 bg-accent/5">
            <CardContent className="p-6 space-y-6">
              <div>
                <h4 className="font-bold text-accent mb-2">Overall Feedback</h4>
                <p className="text-slate-700 leading-relaxed">{aiAnalysis.overallFeedback}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-red-600 mb-2">Weak Areas</h4>
                  <ul className="space-y-1">
                    {aiAnalysis.weakAreas.map((area, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <XCircle className="w-4 h-4 text-red-400" /> {area}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-green-600 mb-2">Suggestions</h4>
                  <ul className="space-y-1">
                    {aiAnalysis.suggestions.map((sug, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle className="w-4 h-4 text-green-400" /> {sug}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : isAnalyzing ? (
          <div className="p-12 flex flex-col items-center gap-4 text-muted-foreground bg-slate-50 rounded-xl border-2 border-dashed">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
            <p>Our AI is deep-diving into your answers...</p>
          </div>
        ) : (
          <div className="p-8 text-center bg-slate-50 rounded-xl border-2 border-dashed">
            <p className="text-muted-foreground mb-4">Unlock personalized insights with AI analysis.</p>
            <Button variant="outline" onClick={handleGetAiAnalysis} disabled={questions.length === 0}>Get AI Insights</Button>
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Review Questions</h2>
        <div className="space-y-4">
          {questions.map((q, i) => {
            const studentAns = studentAnswers[q.id];
            const isCorrect = studentAns === q.correctAnswer;
            const isSkipped = !studentAns;

            return (
              <Card key={q.id} className="overflow-hidden">
                <CardHeader className="p-4 bg-slate-50 flex flex-row items-center justify-between space-y-0">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-400">Q{i + 1}</span>
                    {isSkipped ? (
                       <Badge variant="outline" className="text-slate-500">Skipped</Badge>
                    ) : isCorrect ? (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">Correct</Badge>
                    ) : (
                      <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-red-200">Incorrect</Badge>
                    )}
                  </div>
                  {!explanations[q.id] && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => fetchExplanation(q.id)}
                      disabled={loadingExpl[q.id]}
                      className="text-xs h-8 text-primary"
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      {loadingExpl[q.id] ? "Thinking..." : "AI Explain"}
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                  <p className="font-semibold text-lg">{q.questionText}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = opt === q.correctAnswer;
                      const isStudentOpt = opt === studentAns;
                      return (
                        <div 
                          key={idx} 
                          className={cn(
                            "p-3 rounded-lg border text-sm",
                            isCorrectOpt ? "bg-green-50 border-green-200 text-green-800 font-medium" :
                            isStudentOpt && !isCorrect ? "bg-red-50 border-red-200 text-red-800" :
                            "bg-white border-slate-100 text-slate-600"
                          )}
                        >
                          <span className="mr-2 opacity-50">{String.fromCharCode(65+idx)}.</span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  {explanations[q.id] && (
                    <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/10">
                      <div className="flex items-center gap-2 mb-2 text-primary">
                        <Info className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">AI Explanation</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {explanations[q.id]}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <div className="flex gap-4 pt-8 pb-12">
        <Button variant="outline" className="flex-1" asChild>
          <Link href={`/test/${subjectId}`}><RefreshCcw className="w-4 h-4 mr-2" /> Retake Test</Link>
        </Button>
        <Button className="flex-1" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
