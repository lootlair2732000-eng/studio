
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
import { SUBJECTS } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useUser } from '@/firebase';
import { 
  collection, 
  writeBatch, 
  doc, 
  getDocs, 
  query, 
  limit 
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
          description: "Only administrators can access this page.",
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
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-3 rounded-2xl">
            <LayoutDashboard className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-muted-foreground text-sm">Welcome, {user.email}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 rounded-xl" onClick={() => fileInputRef.current?.click()}>
            <Database className="w-4 h-4" /> Bulk Upload CSV
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            className="hidden" 
            accept=".csv"
          />
          <Button className="gap-2 rounded-xl" variant="destructive" onClick={() => auth?.signOut()}>
            <LogOut className="w-4 h-4" /> Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="data-mgmt" className="space-y-6">
        <TabsList className="bg-muted/50 p-1 rounded-2xl h-12">
          <TabsTrigger value="stats" className="rounded-xl px-6">Overview</TabsTrigger>
          <TabsTrigger value="data-mgmt" className="gap-2 rounded-xl px-6">
            <Upload className="w-4 h-4" /> Bulk Data
          </TabsTrigger>
          <TabsTrigger value="ai-settings" className="gap-2 rounded-xl px-6">
            <Sparkles className="w-4 h-4" /> AI Generator
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="rounded-3xl border-none shadow-md overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-2xl text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Total Students</p>
                  <p className="text-2xl font-black">12,482</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-none shadow-md overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-green-100 p-4 rounded-2xl text-green-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Active Tests</p>
                  <p className="text-2xl font-black">584</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-none shadow-md overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-amber-100 p-4 rounded-2xl text-amber-600">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Avg. Score</p>
                  <p className="text-2xl font-black">68%</p>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-3xl border-none shadow-md overflow-hidden">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-purple-100 p-4 rounded-2xl text-purple-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase">Growth</p>
                  <p className="text-2xl font-black">+12%</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="data-mgmt">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-2 rounded-[2rem] border-none shadow-xl overflow-hidden">
              <CardHeader className="bg-slate-50 border-b p-8">
                <CardTitle>Bulk Upload Questions</CardTitle>
                <CardDescription>
                  Upload questions via CSV. Support for GK, Hindi, Math, and Reasoning.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="font-bold">Target Subject</Label>
                    <Select value={uploadSubject} onValueChange={setUploadSubject}>
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue placeholder="Select Subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {SUBJECTS.map((s) => (
                          <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Upload Mode</Label>
                    <Select value={uploadMode} onValueChange={(v: any) => setUploadMode(v)}>
                      <SelectTrigger className="rounded-xl h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="append">Append (Add to existing)</SelectItem>
                        <SelectItem value="replace">Replace (Delete first 500)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div 
                  className={`border-4 border-dashed rounded-[2rem] p-16 text-center transition-all ${
                    isUploading ? 'bg-muted border-primary/20' : 'hover:border-primary/50 cursor-pointer bg-slate-50/50'
                  }`}
                  onClick={() => !isUploading && fileInputRef.current?.click()}
                >
                  {isUploading ? (
                    <div className="space-y-4">
                      <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
                      <div className="space-y-2">
                        <p className="font-black text-xl">Uploading Questions... {uploadProgress}%</p>
                        <div className="w-full max-w-xs mx-auto h-3 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-300" 
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                        <Upload className="w-10 h-10 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-black text-2xl">Click to select CSV file</p>
                        <p className="text-sm text-muted-foreground font-medium">Headers: question, optionA, optionB, optionC, optionD, answer, explanation</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
                  <div className="bg-blue-500/10 p-2 rounded-lg h-fit">
                    <Activity className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="text-sm text-blue-700 space-y-3">
                    <p className="font-black text-base uppercase tracking-wider">Required CSV Headers:</p>
                    <div className="bg-white p-3 rounded-xl border border-blue-200 font-mono text-xs overflow-x-auto">
                      question, optionA, optionB, optionC, optionD, answer
                    </div>
                    <p className="font-medium">Note: "answer" must be A, B, C, or D. These will be automatically mapped to the full text of the option.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="rounded-3xl border-none shadow-lg">
                <CardHeader className="bg-slate-50 p-6 rounded-t-3xl border-b">
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-500" />
                    Upload Rules
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4 text-sm font-medium">
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <p className="text-slate-600">Uploaded questions are instantly available in mock tests.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                    <p className="text-slate-600">The system will use your uploaded questions before generating AI ones.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="ai-settings">
          <Card className="rounded-[2rem] border-none shadow-xl overflow-hidden">
            <CardHeader className="bg-slate-50 p-8 border-b">
              <CardTitle>AI Control Panel</CardTitle>
              <CardDescription>Toggle real-time AI generation of new questions.</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex items-center justify-between p-8 bg-primary/5 rounded-[2rem] border border-primary/10">
                <div className="space-y-1">
                  <Label className="text-xl font-black">Enable Background AI Refilling</Label>
                  <p className="text-muted-foreground font-medium">
                    Automatically generate new unique questions when user pool runs low.
                  </p>
                </div>
                <Switch 
                  checked={useAI} 
                  onCheckedChange={setUseAI}
                  className="scale-150"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
