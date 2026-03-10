"use client"

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Users, FileText, Plus, Search, Trash2, 
  TrendingUp, Activity, Sparkles, Database, Save,
  Upload, AlertTriangle, CheckCircle, Loader2, LogOut, LayoutDashboard
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell 
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SUBJECTS } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useUser } from '@/firebase';
import { 
  collection, 
  writeBatch, 
  doc, 
  getDocs, 
  query, 
  limit,
  deleteDoc
} from 'firebase/firestore';
import Papa from 'papaparse';

const SUBJECT_COLLECTION_MAP: Record<string, string> = {
  gk: 'gk_questions',
  hindi: 'hindi_questions',
  math: 'math_questions',
  reasoning: 'reasoning_questions',
};

const ADMIN_EMAIL = 'admin@gmail.com';

interface UploadedQuestion {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answer: string;
  explanation?: string;
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const router = useRouter();
  const { firestore, auth } = useFirebase();
  const { user, isUserLoading } = useUser();
  const [useAI, setUseAI] = useState(true);
  
  // Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSubject, setUploadSubject] = useState<string>('gk');
  const [uploadMode, setUploadMode] = useState<'append' | 'replace'>('append');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Security Check: Only allow admin@gmail.com
  useEffect(() => {
    if (!isUserLoading) {
      if (!user || user.email !== ADMIN_EMAIL) {
        toast({
          variant: "destructive",
          title: "Access Denied",
          description: "This dashboard is restricted to administrator accounts.",
        });
        router.push('/profile');
      }
    }
  }, [user, isUserLoading, router, toast]);

  const validateQuestion = (q: any): q is UploadedQuestion => {
    return (
      q &&
      typeof q.question === 'string' && q.question.trim().length > 0 &&
      typeof q.optionA === 'string' &&
      typeof q.optionB === 'string' &&
      typeof q.optionC === 'string' &&
      typeof q.optionD === 'string' &&
      typeof q.answer === 'string' && ['A', 'B', 'C', 'D'].includes(q.answer.trim().toUpperCase())
    );
  };

  const processUpload = async (file: File) => {
    if (!firestore) return;
    setIsUploading(true);
    setUploadProgress(0);

    const collectionName = SUBJECT_COLLECTION_MAP[uploadSubject];
    if (!collectionName) {
      toast({ variant: "destructive", title: "Invalid Subject", description: "Subject mapping not found." });
      setIsUploading(false);
      return;
    }

    const parseFile = (): Promise<UploadedQuestion[]> => {
      return new Promise((resolve, reject) => {
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => resolve(results.data as UploadedQuestion[]),
          error: (err) => reject(err),
        });
      });
    };

    try {
      const questions = await parseFile();
      const validQuestions = questions.filter(validateQuestion);

      if (validQuestions.length === 0) {
        throw new Error("No valid questions found. Headers should be: question, optionA, optionB, optionC, optionD, answer");
      }

      // If Replace Mode, delete existing (limited to batch safety)
      if (uploadMode === 'replace') {
        const qSnap = await getDocs(query(collection(firestore, collectionName), limit(500)));
        const batch = writeBatch(firestore);
        qSnap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }

      // Upload in batches
      const batchSize = 100;
      for (let i = 0; i < validQuestions.length; i += batchSize) {
        const chunk = validQuestions.slice(i, i + batchSize);
        const batch = writeBatch(firestore);
        
        chunk.forEach((q) => {
          const newDocRef = doc(collection(firestore, collectionName));
          const options = [q.optionA.trim(), q.optionB.trim(), q.optionC.trim(), q.optionD.trim()];
          const correctIdx = ['A', 'B', 'C', 'D'].indexOf(q.answer.trim().toUpperCase());
          
          batch.set(newDocRef, {
            id: newDocRef.id,
            subjectId: uploadSubject,
            questionText: q.question.trim(),
            optionA: q.optionA.trim(),
            optionB: q.optionB.trim(),
            optionC: q.optionC.trim(),
            optionD: q.optionD.trim(),
            options: options,
            correctAnswer: options[correctIdx] || options[0],
            correctOption: q.answer.trim().toUpperCase(),
            explanation: q.explanation?.trim() || "No explanation provided.",
            difficultyLevel: 'Medium',
            creationDate: new Date().toISOString(),
            isGenerated: false
          });
        });

        await batch.commit();
        setUploadProgress(Math.round(((i + chunk.length) / validQuestions.length) * 100));
      }

      toast({
        title: "Upload Successful",
        description: `Successfully added ${validQuestions.length} questions to ${uploadSubject.toUpperCase()}.`,
      });
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Upload Failed",
        description: err.message || "An error occurred during upload.",
      });
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processUpload(file);
    }
  };

  if (isUserLoading || !user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-4 rounded-[1.5rem] shadow-inner text-primary">
            <LayoutDashboard className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-4xl font-black">Admin Panel</h1>
            <p className="text-muted-foreground font-medium flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Connected as {user.email}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="lg" className="gap-2 rounded-2xl h-14 border-2 font-bold" onClick={() => fileInputRef.current?.click()}>
            <Database className="w-5 h-5" /> Bulk Upload CSV
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            className="hidden" 
            accept=".csv"
          />
          <Button size="lg" className="gap-2 rounded-2xl h-14 font-bold bg-destructive hover:bg-destructive/90 shadow-xl shadow-destructive/10" onClick={() => auth?.signOut()}>
            <LogOut className="w-5 h-5" /> Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="data-mgmt" className="space-y-8">
        <TabsList className="bg-slate-100 p-1.5 rounded-[2rem] h-16 w-fit shadow-inner">
          <TabsTrigger value="stats" className="rounded-[1.5rem] px-8 font-black text-sm h-full data-[state=active]:bg-white data-[state=active]:shadow-md">OVERVIEW</TabsTrigger>
          <TabsTrigger value="data-mgmt" className="gap-2 rounded-[1.5rem] px-8 font-black text-sm h-full data-[state=active]:bg-white data-[state=active]:shadow-md">
            <Upload className="w-4 h-4" /> BULK DATA
          </TabsTrigger>
          <TabsTrigger value="ai-settings" className="gap-2 rounded-[1.5rem] px-8 font-black text-sm h-full data-[state=active]:bg-white data-[state=active]:shadow-md">
            <Sparkles className="w-4 h-4" /> AI CONTROL
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="rounded-[2rem] border-none shadow-lg group hover:scale-[1.03] transition-transform">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="bg-blue-50 p-5 rounded-2xl text-blue-600">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mb-1">Students</p>
                  <p className="text-3xl font-black">12.4K</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-none shadow-lg group hover:scale-[1.03] transition-transform">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="bg-green-50 p-5 rounded-2xl text-green-600">
                  <FileText className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mb-1">Live Tests</p>
                  <p className="text-3xl font-black">842</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-none shadow-lg group hover:scale-[1.03] transition-transform">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="bg-amber-50 p-5 rounded-2xl text-amber-600">
                  <Activity className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mb-1">Avg Accuracy</p>
                  <p className="text-3xl font-black">68%</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-[2rem] border-none shadow-lg group hover:scale-[1.03] transition-transform">
              <CardContent className="p-8 flex items-center gap-6">
                <div className="bg-purple-50 p-5 rounded-2xl text-purple-600">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-black uppercase tracking-widest mb-1">Weekly Growth</p>
                  <p className="text-3xl font-black">+14%</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="data-mgmt">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-2 rounded-[2.5rem] border-none shadow-2xl overflow-hidden">
              <CardHeader className="bg-slate-50 border-b p-10">
                <CardTitle className="text-2xl font-black">Bulk Data Upload</CardTitle>
                <CardDescription className="text-lg font-medium">
                  Upload professionally verified questions to the database via CSV.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="font-black text-sm uppercase tracking-widest ml-1">Target Subject</Label>
                    <Select value={uploadSubject} onValueChange={setUploadSubject}>
                      <SelectTrigger className="rounded-2xl h-14 border-2 font-bold">
                        <SelectValue placeholder="Select Subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {SUBJECTS.map((s) => (
                          <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-3">
                    <Label className="font-black text-sm uppercase tracking-widest ml-1">Import Mode</Label>
                    <Select value={uploadMode} onValueChange={(v: any) => setUploadMode(v)}>
                      <SelectTrigger className="rounded-2xl h-14 border-2 font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="append">Append (Safely add to pool)</SelectItem>
                        <SelectItem value="replace">Wipe & Replace (Clean install)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div 
                  className={`border-4 border-dashed rounded-[3rem] p-20 text-center transition-all group ${
                    isUploading ? 'bg-slate-100 border-primary/20' : 'hover:border-primary/50 cursor-pointer bg-slate-50/50 hover:bg-white'
                  }`}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                >
                  {isUploading ? (
                    <div className="space-y-6">
                      <div className="relative w-20 h-20 mx-auto">
                        <Loader2 className="w-full h-full text-primary animate-spin" />
                      </div>
                      <div className="space-y-3">
                        <p className="font-black text-2xl uppercase tracking-tighter">Uploading... {uploadProgress}%</p>
                        <div className="w-full max-w-sm mx-auto h-4 bg-slate-200 rounded-full overflow-hidden border-2 border-white shadow-inner">
                          <div 
                            className="h-full bg-primary transition-all duration-500 rounded-full" 
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="bg-primary/5 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                        <Upload className="w-12 h-12 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <p className="font-black text-3xl">Drop CSV file here</p>
                        <p className="text-muted-foreground font-bold uppercase text-xs tracking-widest">or click to browse local files</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10 flex gap-6 items-start">
                  <div className="bg-primary p-3 rounded-2xl shrink-0">
                    <Database className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-4 w-full">
                    <p className="font-black text-lg uppercase tracking-tight">Required CSV Format:</p>
                    <div className="bg-white p-4 rounded-xl border-2 border-primary/10 font-mono text-sm shadow-inner overflow-x-auto whitespace-nowrap">
                      question, optionA, optionB, optionC, optionD, answer, explanation
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm font-medium text-slate-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> "answer" must be A, B, C, or D
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> Explanation is optional but recommended
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> Use UTF-8 encoding for Hindi text
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" /> Exactly 6 or 7 headers required
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="rounded-[2rem] border-none shadow-xl bg-slate-900 text-white">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-black flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-primary" />
                    AI Refill Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                   <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                      <span className="font-bold text-slate-400">Status</span>
                      <Badge className="bg-green-500 text-white border-none font-bold">ACTIVE</Badge>
                   </div>
                   <div className="space-y-2">
                      <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500 mb-1">
                         <span>Monthly Pool Growth</span>
                         <span>84%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-primary w-[84%] rounded-full shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                      </div>
                   </div>
                   <p className="text-sm text-slate-400 font-medium leading-relaxed">
                     The system automatically generates new questions when subject pools drop below 50 unique items per student.
                   </p>
                </CardContent>
              </Card>

              <Card className="rounded-[2rem] border-none shadow-xl border-2 border-dashed border-slate-200">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-black flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-amber-500" />
                    Security Protocol
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-4">
                  <p className="text-sm font-medium text-slate-500 leading-relaxed">
                    All manual uploads are instantly pushed to production. Ensure data accuracy before uploading in "Replace" mode.
                  </p>
                  <Button variant="ghost" className="w-full text-slate-400 font-bold hover:text-slate-600">
                    Download Template.csv
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="ai-settings">
          <Card className="rounded-[3rem] border-none shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <CardHeader className="bg-slate-50 p-12 border-b">
              <CardTitle className="text-3xl font-black">AI Automation Center</CardTitle>
              <CardDescription className="text-lg font-medium">Configure global AI parameters for question generation and student feedback.</CardDescription>
            </CardHeader>
            <CardContent className="p-12 space-y-10">
              <div className="flex items-center justify-between p-10 bg-white rounded-[2.5rem] border shadow-lg border-slate-100">
                <div className="space-y-2">
                  <Label className="text-2xl font-black">Background Question Generation</Label>
                  <p className="text-muted-foreground text-lg font-medium max-w-xl">
                    Enable Genkit to automatically fill question pools for all subjects based on SSC/UPSC exam patterns.
                  </p>
                </div>
                <Switch 
                  checked={useAI} 
                  onCheckedChange={setUseAI}
                  className="scale-150 data-[state=checked]:bg-primary"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-10 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100 space-y-4">
                  <h4 className="font-black text-xl uppercase tracking-tighter">AI Difficulty Bias</h4>
                  <div className="flex gap-2">
                    {['Easy', 'Medium', 'Hard'].map((d) => (
                      <Button key={d} variant={d === 'Medium' ? 'default' : 'outline'} className="flex-1 rounded-xl h-12 font-bold">
                        {d}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="p-10 rounded-[2.5rem] bg-slate-50 border-2 border-slate-100 space-y-4">
                  <h4 className="font-black text-xl uppercase tracking-tighter">Language Focus</h4>
                  <div className="flex gap-2">
                    <Button className="flex-1 rounded-xl h-12 font-bold">Pure Hindi (Devenagari)</Button>
                    <Button variant="outline" className="flex-1 rounded-xl h-12 font-bold">Hinglish Mix</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}