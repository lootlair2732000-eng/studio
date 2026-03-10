
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Zap, Clock, ArrowRight, Loader2, Sparkles, 
  ShieldCheck, BrainCircuit, ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function DailyQuizLanding() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const startQuiz = () => {
    setIsLoading(true);
    // Redirect to a randomized mixed test
    // For now, redirect to a random subject, or we can handle "mixed" in the test page
    const subjects = ['gk', 'math', 'hindi', 'reasoning'];
    const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
    router.push(`/test/${randomSubject}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 md:p-8">
      <Card className="max-w-2xl w-full border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
        <div className="bg-primary p-10 md:p-16 text-white text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 bg-white/10 -rotate-12 translate-x-8 -translate-y-8 rounded-full" />
          <div className="bg-white/20 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto backdrop-blur-md shadow-inner mb-6">
            <Zap className="w-12 h-12 fill-white" />
          </div>
          <div className="space-y-2 relative z-10">
            <h1 className="text-4xl font-black">डेली क्विज चैलेंज</h1>
            <p className="text-primary-foreground/80 text-lg font-medium">
              अपनी तैयारी को जांचें और हर दिन 15 नए प्रश्नों का सामना करें।
            </p>
          </div>
          <div className="flex justify-center gap-4 relative z-10">
            <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-1.5 px-4 rounded-full gap-2">
              <Clock className="w-4 h-4" /> 10 मिनट
            </Badge>
            <Badge className="bg-white/20 hover:bg-white/30 text-white border-none py-1.5 px-4 rounded-full gap-2">
              <BrainCircuit className="w-4 h-4" /> 15 प्रश्न
            </Badge>
          </div>
        </div>
        
        <CardContent className="p-8 md:p-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-sm">सभी विषयों का मिश्रण</p>
                <p className="text-xs text-muted-foreground">GK, Math, Hindi और Reasoning से चुनिंदा प्रश्न।</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="bg-accent/10 p-2 rounded-lg text-accent">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-sm">AI पावर्ड एनालिसिस</p>
                <p className="text-xs text-muted-foreground">क्विज के बाद विस्तृत AI फीडबैक प्राप्त करें।</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Button 
              size="lg" 
              className="w-full h-16 text-xl font-bold rounded-2xl shadow-xl shadow-primary/20 gap-3"
              onClick={startQuiz}
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "क्विज शुरू करें"}
              {!isLoading && <ArrowRight className="w-6 h-6" />}
            </Button>
            <Button 
              variant="ghost" 
              className="w-full text-slate-400 font-bold"
              onClick={() => router.back()}
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> वापस जाएं
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <p className="mt-8 text-slate-400 text-sm font-medium flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent" /> 
        आज 12,482 छात्रों ने यह क्विज पूरा किया
      </p>
    </div>
  );
}
