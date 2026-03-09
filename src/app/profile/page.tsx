"use client"

import { useState } from 'react';
import { User, LogIn, Mail, Lock, ShieldCheck, Award, History, LogOut, Info } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulating sign in logic
    setTimeout(() => {
      if (email === 'test@gmail.com' && password === 'password123') {
        setIsLoggedIn(true);
        toast({
          title: "Sign-In Successful",
          description: "Welcome back, Student #4281!",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Authentication Failed",
          description: "Please use the demo credentials provided below.",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast({
      title: "Logged Out",
      description: "You have been successfully signed out.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-2xl border-none rounded-3xl overflow-hidden">
          <div className="bg-primary p-8 text-white text-center space-y-2">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <LogIn className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="text-primary-foreground/70">Sign in to track your exam progress</p>
          </div>
          <CardContent className="p-8 pt-10">
            <form onSubmit={handleSignIn} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Gmail Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input 
                    id="email" 
                    placeholder="test@gmail.com" 
                    className="pl-10" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs">Forgot Password?</Button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="password123" 
                    className="pl-10" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 text-lg rounded-xl shadow-lg" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="bg-slate-50 p-6 flex flex-col gap-4 border-t">
            <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl border border-blue-100 w-full">
              <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-700 leading-relaxed">
                <p className="font-bold mb-1">Demo Credentials:</p>
                <p>Email: <span className="font-mono bg-white px-1 rounded">test@gmail.com</span></p>
                <p>Password: <span className="font-mono bg-white px-1 rounded">password123</span></p>
              </div>
            </div>
            <p className="text-xs text-center text-slate-500">
              Don&apos;t have an account? <Button variant="link" className="h-auto p-0 text-xs font-bold">Register Now</Button>
            </p>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-8 rounded-3xl shadow-md border border-slate-100">
        <div className="relative">
          <Avatar className="h-24 w-24 border-4 border-primary/10 shadow-xl">
            <AvatarImage src="https://picsum.photos/seed/student/200" />
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 bg-green-500 border-4 border-white w-6 h-6 rounded-full" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <h1 className="text-3xl font-bold">Student #4281</h1>
            <Badge className="w-fit mx-auto md:mx-0">Silver Tier</Badge>
          </div>
          <p className="text-muted-foreground font-medium">Preparing for SSC & UP Police Exams</p>
          <p className="text-xs text-slate-400">Member since February 2024</p>
        </div>
        <Button variant="outline" className="gap-2 rounded-xl" onClick={handleLogout}>
          <LogOut className="w-4 h-4" /> Logout
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-md bg-white rounded-2xl">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
            <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
              <Award className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold">1,420</p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Points</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-white rounded-2xl">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
            <div className="bg-orange-100 p-3 rounded-2xl text-orange-600">
              <History className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold">12</p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Tests Taken</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-white rounded-2xl">
          <CardContent className="p-6 flex flex-col items-center text-center space-y-2">
            <div className="bg-green-100 p-3 rounded-2xl text-green-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold">78%</p>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Avg. Accuracy</p>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Recent Test History</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="hover:border-primary/30 transition-all cursor-pointer group rounded-2xl border-slate-100 overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 p-5">
                  <div className="bg-slate-100 p-3 rounded-xl group-hover:bg-primary/10 transition-colors">
                    <History className="w-5 h-5 text-slate-600 group-hover:text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">General Knowledge Mock Test</p>
                    <p className="text-xs text-slate-400">Taken {i * 2} days ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-primary">18/20</p>
                    <p className="text-[10px] font-bold text-green-600">90% Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Button variant="ghost" className="w-full text-slate-400 text-xs">View Full History</Button>
      </section>
    </div>
  );
}
