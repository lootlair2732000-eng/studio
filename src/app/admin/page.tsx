"use client"

import { useState } from 'react';
import { 
  LayoutDashboard, Users, FileText, Settings, 
  Plus, Search, Edit2, Trash2, 
  TrendingUp, Activity, CheckCircle, Clock,
  Sparkles, ShieldCheck, Database, Save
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
import { SUBJECTS, MOCK_QUESTIONS } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [useAI, setUseAI] = useState(true);
  const [apiKey, setApiKey] = useState('••••••••••••••••');
  const [questionCount, setQuestionCount] = useState('10');

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "AI Generator configuration has been updated successfully.",
    });
  };

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground">Manage content and AI generator settings.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Database className="w-4 h-4" /> Bulk Upload
          </Button>
          <Button className="gap-2">
            <Plus className="w-4 h-4" /> Add Question
          </Button>
        </div>
      </div>

      <Tabs defaultValue="stats" className="space-y-6">
        <TabsList className="bg-muted/50 p-1">
          <TabsTrigger value="stats">Overview</TabsTrigger>
          <TabsTrigger value="questions">Questions</TabsTrigger>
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
                <CardDescription>Browse and edit questions from the static database.</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search questions..." className="pl-9 h-9" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-6">Question</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_QUESTIONS.map((q) => (
                    <TableRow key={q.id}>
                      <TableCell className="pl-6 font-medium max-w-xs truncate">
                        {q.questionText}
                      </TableCell>
                      <TableCell>
                        <span className="bg-slate-100 px-2 py-1 rounded text-xs">
                          {SUBJECTS.find(s => s.id === q.subjectId)?.name}
                        </span>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit2 className="w-4 h-4 text-slate-400" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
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

              <Card>
                <CardHeader>
                  <CardTitle>Batch Generator</CardTitle>
                  <CardDescription>Generate questions in bulk to populate your database.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Subject</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {SUBJECTS.map(s => (
                            <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Quantity</Label>
                      <Input type="number" placeholder="e.g. 50" min="1" max="100" />
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">Start Batch Generation</Button>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary" />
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
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Tokens Used (Today)</span>
                    <span className="font-mono">12.4k / 100k</span>
                  </div>
                </CardContent>
              </Card>

              <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-xs text-amber-800 font-medium flex items-center gap-2 mb-2">
                  <Activity className="w-3 h-3" />
                  Important Tip
                </p>
                <p className="text-[11px] text-amber-700 leading-relaxed">
                  The AI generator uses your Google Gemini API key. Make sure your quota is sufficient for daily traffic. 
                  Questions are generated in Hindi by default.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
