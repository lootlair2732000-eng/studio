"use client"

import { useState, useRef } from 'react';
import { 
  Users, FileText, Plus, Search, Edit2, Trash2, 
  TrendingUp, Activity, Sparkles, Database, Save,
  Upload, AlertTriangle, CheckCircle, XCircle, Loader2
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
import { useFirebase } from '@/firebase';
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

interface UploadedQuestion {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answer: string;
  subject: string;
}

export default function AdminDashboard() {
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const [useAI, setUseAI] = useState(true);
  const [apiKey, setApiKey] = useState('••••••••••••••••');
  const [questionCount, setQuestionCount] = useState('10');
  
  // Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSubject, setUploadSubject] = useState<string>('gk');
  const [uploadMode, setUploadMode] = useState<'append' | 'replace'>('append');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "AI Generator configuration has been updated successfully.",
    });
  };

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
        if (file.type === 'application/json' || file.name.endsWith('.json')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const data = JSON.parse(e.target?.result as string);
              resolve(Array.isArray(data) ? data : [data]);
            } catch (err) {
              reject(new Error("Invalid JSON format."));
            }
          };
          reader.readAsText(file);
        } else {
          Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => resolve(results.data as UploadedQuestion[]),
            error: (err) => reject(err),
          });
        }
      });
    };

    try {
      const questions = await parseFile();
      const validQuestions = questions.filter(validateQuestion);

      if (validQuestions.length === 0) {
        throw new Error("No valid questions found. Check your column headers: question, optionA, optionB, optionC, optionD, answer.");
      }

      // Automatically de-duplicate within the uploaded file
      const uniqueToUpload: UploadedQuestion[] = [];
      const seenInBatch = new Set<string>();
      
      for (const q of validQuestions) {
        const key = q.question.trim().toLowerCase();
        if (!seenInBatch.has(key)) {
          seenInBatch.add(key);
          uniqueToUpload.push(q);
        }
      }

      const duplicateCount = validQuestions.length - uniqueToUpload.length;

      // If Replace Mode, delete existing first
      if (uploadMode === 'replace') {
        const qSnap = await getDocs(query(collection(firestore, collectionName), limit(500)));
        const batch = writeBatch(firestore);
        qSnap.docs.forEach((d) => batch.delete(d.ref));
        await batch.commit();
      }

      // Upload in batches of 500
      const batchSize = 500;
      for (let i = 0; i < uniqueToUpload.length; i += batchSize) {
        const chunk = uniqueToUpload.slice(i, i + batchSize);
        const batch = writeBatch(firestore);
        
        chunk.forEach((q) => {
          const newDocRef = doc(collection(firestore, collectionName));
          batch.set(newDocRef, {
            id: newDocRef.id,
            subjectId: uploadSubject,
            questionText: q.question.trim(),
            optionA: q.optionA.trim(),
            optionB: q.optionB.trim(),
            optionC: q.optionC.trim(),
            optionD: q.optionD.trim(),
            correctOption: q.answer.trim().toUpperCase(),
            difficultyLevel: 'Medium',
            creationDate: new Date().toISOString(),
            isGenerated: false
          });
        });

        await batch.commit();
        setUploadProgress(Math.round(((i + chunk.length) / uniqueToUpload.length) * 100));
      }

      toast({
        title: "Upload Successful",
        description: `Successfully processed ${validQuestions.length} items. Uploaded ${uniqueToUpload.length} unique questions to ${uploadSubject.toUpperCase()}.${duplicateCount > 0 ? ` (${duplicateCount} duplicates were filtered out).` : ''}`,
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

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground">Manage content and AI generator settings.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2" onClick={() => fileInputRef.current?.click()}>
            <Database className="w-4 h-4" /> Bulk Upload
          </Button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            className="hidden" 
            accept=".csv,.json"
          />
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Question
          </Button>
        </div>
      </div>

      <Tabs defaultValue="stats" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="stats">Overview</TabsTrigger>
          <TabsTrigger value="questions">Questions</TabsTrigger>
          <TabsTrigger value="data-mgmt" className="gap-2">
            <Upload className="w-4 h-4" /> Bulk Data
          </TabsTrigger>
          <TabsTrigger value="ai-settings" className="gap-2">
            <Sparkles className="w-4 h-4" /> AI Generator
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold">12,482</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Active Tests</p>
                  <p className="text-2xl font-bold">584</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-xl text-amber-600">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Avg. Score</p>
                  <p className="text-2xl font-bold">68%</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Growth</p>
                  <p className="text-2xl font-bold">+12%</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Real-time performance of test takers.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="pl-6">Student</TableHead>
                      <TableHead>Test</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead className="text-right pr-6">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i}>
                        <TableCell className="pl-6 font-medium">Student #{4280 + i}</TableCell>
                        <TableCell>General Knowledge</TableCell>
                        <TableCell>
                          <span className="text-green-600 font-bold">18/20</span>
                        </TableCell>
                        <TableCell className="text-right pr-6 text-muted-foreground text-xs">
                          {i * 2}m ago
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full justify-start gap-2" variant="outline">
                  <FileText className="w-4 h-4" /> Download Report
                </Button>
                <Button className="w-full justify-start gap-2" variant="outline">
                  <Users className="w-4 h-4" /> Message Students
                </Button>
                <Button className="w-full justify-start gap-2 text-red-600 hover:text-red-700 hover:bg-red-50" variant="outline">
                  <Trash2 className="w-4 h-4" /> Clear Cache
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="questions">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Manage Questions</CardTitle>
                <CardDescription>Browse and edit questions from the database.</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search questions..." className="pl-9 h-9" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-12 text-center">
                <Database className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <p className="text-muted-foreground">Select a subject in the Bulk Data tab to view and manage collection specific questions.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data-mgmt">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Bulk Upload Questions</CardTitle>
                <CardDescription>
                  Upload questions via CSV or JSON. Support for GK, Hindi, Math, and Reasoning.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Target Subject</Label>
                    <Select value={uploadSubject} onValueChange={setUploadSubject}>
                      <SelectTrigger>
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
                    <Label>Upload Mode</Label>
                    <Select value={uploadMode} onValueChange={(v: any) => setUploadMode(v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="append">Append (Add to existing)</SelectItem>
                        <SelectItem value="replace">Replace (Delete existing first)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div 
                  className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                    isUploading ? 'bg-muted border-primary/20' : 'hover:border-primary/50'
                  }`}
                >
                  {isUploading ? (
                    <div className="space-y-4">
                      <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto" />
                      <div className="space-y-2">
                        <p className="font-bold">Uploading Questions... {uploadProgress}%</p>
                        <div className="w-full max-w-xs mx-auto h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all" 
                            style={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-primary/5 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                        <Upload className="w-8 h-8 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-lg">Click to select file</p>
                        <p className="text-sm text-muted-foreground">Supported formats: .csv, .json</p>
                      </div>
                      <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                        Choose File
                      </Button>
                    </div>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                  <Activity className="w-5 h-5 text-blue-500 shrink-0" />
                  <div className="text-xs text-blue-700 space-y-2">
                    <p className="font-bold">Required CSV Headers:</p>
                    <code className="bg-white px-2 py-1 rounded block w-fit">
                      question, optionA, optionB, optionC, optionD, answer
                    </code>
                    <p>Note: "answer" must be A, B, C, or D.</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Upload Rules
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    <p className="text-muted-foreground">Files are validated before upload starts.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    <p className="text-muted-foreground">"Replace" mode deletes the first 500 questions found.</p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    <p className="text-muted-foreground">Duplicate questions in the file are automatically filtered.</p>
                  </div>
                </CardContent>
              </Card>

              <div className="p-4 bg-slate-900 rounded-2xl text-white space-y-4">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  <span className="font-bold">Storage Stats</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-slate-400">GK Questions</span>
                    <span className="font-mono">1.2k</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-slate-400">Hindi Questions</span>
                    <span className="font-mono">840</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Records</span>
                    <span className="text-primary font-bold">4.8k</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="ai-settings">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 text-primary mb-1">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-sm font-bold uppercase tracking-wider">AI Configuration</span>
                  </div>
                  <CardTitle>Question Generator Settings</CardTitle>
                  <CardDescription>
                    Configure how AI generates new questions for students in real-time.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div className="space-y-0.5">
                      <Label className="text-base">Enable AI Generation</Label>
                      <p className="text-sm text-muted-foreground">
                        When enabled, tests will feature unique AI-generated questions.
                      </p>
                    </div>
                    <Switch 
                      checked={useAI} 
                      onCheckedChange={setUseAI}
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <div className="space-y-2">
                      <Label>AI Service Provider</Label>
                      <Select defaultValue="google">
                        <SelectTrigger>
                          <SelectValue placeholder="Select Provider" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="google">Google Gemini API (via Genkit)</SelectItem>
                          <SelectItem value="openai" disabled>OpenAI GPT-4 (Coming Soon)</SelectItem>
                          <SelectItem value="anthropic" disabled>Claude 3 (Coming Soon)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>API Key</Label>
                      <div className="flex gap-2">
                        <Input 
                          type="password" 
                          value={apiKey} 
                          onChange={(e) => setApiKey(e.target.value)}
                          placeholder="Enter your API key"
                        />
                        <Button variant="outline">Verify</Button>
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        Recommended: Set this in your .env file for security.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Questions Per Test</Label>
                        <Select value={questionCount} onValueChange={setQuestionCount}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="5">5 Questions</SelectItem>
                            <SelectItem value="10">10 Questions</SelectItem>
                            <SelectItem value="15">15 Questions</SelectItem>
                            <SelectItem value="20">20 Questions</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Target Exams</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold">SSC</span>
                          <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold">RAILWAY</span>
                          <span className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold">UP POLICE</span>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full gap-2 mt-4" onClick={handleSaveSettings}>
                      <Save className="w-4 h-4" /> Save AI Configuration
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">AI Engine</span>
                    <span className="text-green-600 font-bold flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      Connected
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">API Latency</span>
                    <span className="font-mono">1.2s</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}