
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, LogIn, Mail, Lock, ShieldCheck, Award, History, LogOut, Info, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useUser } from '@/firebase';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

const ADMIN_EMAIL = 'admin@gmail.com';

export default function ProfilePage() {
  const { toast } = useToast();
  const router = useRouter();
  const { auth } = useFirebase();
  const { user, isUserLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user?.email === ADMIN_EMAIL) {
      toast({
        title: "Admin Detected",
        description: "Redirecting to Admin Panel...",
      });
      router.push('/admin');
    }
  }, [user, router, toast]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setIsLoading(true);
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Welcome back!",
        description: `Successfully signed in as ${email}`,
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Sign-In Failed",
        description: err.message || "Please check your credentials.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    toast({
      title: "Logged Out",
      description: "You have been successfully signed out.",
    });
  };

  if (isUserLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-2xl border-none rounded-3xl overflow-hidden">
          <div className="bg-primary p-8 text-white text-center space-y-2">
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
              <LogIn className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold">Smart Mock Test</h1>
            <p className="text-primary-foreground/70">Sign in to track your progress</p>
          </div>
          <CardContent className="p-8 pt-10">
            <form onSubmit={handleSignIn} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input 
                    id="email" 
                    type="email"
                    placeholder="student@example.com" 
                    className="pl-10" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button type="submit" className="w-full h-12 text-lg rounded-xl shadow-lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="bg-slate-50 p-6 flex flex-col gap-4 border-t">
            <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-xl border border-amber-100 w-full">
              <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-700 leading-relaxed">
                <p className="font-bold mb-1">Admin Access:</p>
                <p>Login with <span className="font-mono bg-white px-1 rounded">{ADMIN_EMAIL}</span> to access the management panel.</p>
                <p className="mt-1 opacity-70 italic">Note: Password should be created in Firebase Console.</p>
              </div>
            </div>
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
            <AvatarImage src={`https://picsum.photos/seed/${user.uid}/200`} />
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 bg-green-500 border-4 border-white w-6 h-6 rounded-full" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <h1 className="text-3xl font-bold truncate max-w-[200px]">{user.email?.split('@')[0]}</h1>
            <Badge className="w-fit mx-auto md:mx-0">Member</Badge>
          </div>
          <p className="text-muted-foreground font-medium">{user.email}</p>
        </div>
        <div className="flex gap-2">
          {user.email === ADMIN_EMAIL && (
            <Button variant="outline" className="gap-2 rounded-xl" onClick={() => router.push('/admin')}>
              <ShieldCheck className="w-4 h-4" /> Admin Panel
            </Button>
          )}
          <Button variant="destructive" className="gap-2 rounded-xl" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>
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
    </div>
  );
}
