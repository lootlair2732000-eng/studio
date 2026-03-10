
"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, LogIn, Mail, Lock, ShieldCheck, Award, History, LogOut, Info, Loader2, UserPlus } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useFirebase, useUser } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';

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
        title: "Admin Access Granted",
        description: "Redirecting to Admin Dashboard...",
      });
      router.push('/admin');
    }
  }, [user, router, toast]);

  const handleAuth = async (type: 'signin' | 'signup') => {
    if (!auth) return;
    
    if (!email || !password) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please enter both email and password.",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      if (type === 'signin') {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!", description: `Signed in as ${email}` });
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        toast({ title: "Account Created!", description: `Welcome to Smart Mock Test, ${email}` });
      }
    } catch (err: any) {
      let msg = "Authentication failed.";
      if (err.code === 'auth/invalid-credential') msg = "Incorrect email or password.";
      if (err.code === 'auth/email-already-in-use') msg = "This email is already registered. Try signing in.";
      if (err.code === 'auth/weak-password') msg = "Password should be at least 6 characters.";
      if (err.code === 'auth/invalid-email') msg = "Please enter a valid email address.";
      
      toast({
        variant: "destructive",
        title: type === 'signin' ? "Sign-In Failed" : "Sign-Up Failed",
        description: msg,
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
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="font-bold text-slate-500">Checking your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full shadow-2xl border-none rounded-[2.5rem] overflow-hidden">
          <div className="bg-primary p-10 text-white text-center space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 bg-white/10 -rotate-12 translate-x-8 -translate-y-8 rounded-full" />
            <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2 backdrop-blur-md relative z-10">
              <User className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black relative z-10">Smart Mock Test</h1>
            <p className="text-primary-foreground/70 font-medium relative z-10">Join our growing student community</p>
          </div>
          
          <CardContent className="p-8 pt-10">
            <Tabs defaultValue="signin" className="space-y-8">
              <TabsList className="grid grid-cols-2 w-full rounded-2xl h-14 bg-slate-100 p-1">
                <TabsTrigger value="signin" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Sign In</TabsTrigger>
                <TabsTrigger value="signup" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">Sign Up</TabsTrigger>
              </TabsList>

              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-bold ml-1">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <Input 
                      id="email" 
                      type="email"
                      placeholder="admin@gmail.com" 
                      className="pl-12 h-12 rounded-xl border-2 transition-all focus:ring-4 focus:ring-primary/10" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-bold ml-1">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-12 h-12 rounded-xl border-2 transition-all focus:ring-4 focus:ring-primary/10" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <TabsContent value="signin">
                <Button 
                  className="w-full h-14 text-lg font-bold rounded-xl shadow-xl shadow-primary/20 gap-2" 
                  onClick={() => handleAuth('signin')}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <LogIn className="w-6 h-6" />}
                  Sign In
                </Button>
              </TabsContent>

              <TabsContent value="signup">
                <Button 
                  className="w-full h-14 text-lg font-bold rounded-xl shadow-xl shadow-primary/20 gap-2" 
                  onClick={() => handleAuth('signup')}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <UserPlus className="w-6 h-6" />}
                  Create Account
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>

          <CardFooter className="bg-slate-50 p-8 flex flex-col gap-4 border-t border-slate-100">
            <div className="flex items-start gap-3 bg-amber-50 p-4 rounded-2xl border border-amber-100 w-full">
              <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-700 leading-relaxed font-medium">
                <p className="font-black uppercase tracking-wider mb-1">Admin Access Setup:</p>
                <p>To access the Admin Panel, go to <b>Sign Up</b> and use <span className="font-mono bg-white px-1.5 py-0.5 rounded border border-amber-200">admin@gmail.com</span> with any password.</p>
              </div>
            </div>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 bg-primary/5 -rotate-12 translate-x-10 -translate-y-10 rounded-full" />
        <div className="relative">
          <Avatar className="h-28 w-28 border-4 border-white shadow-2xl">
            <AvatarImage src={`https://picsum.photos/seed/${user.uid}/200`} />
            <AvatarFallback><User /></AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 bg-green-500 border-4 border-white w-7 h-7 rounded-full shadow-lg" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-1 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <h1 className="text-3xl font-black truncate max-w-[250px]">{user.email?.split('@')[0]}</h1>
            <Badge className="w-fit mx-auto md:mx-0 bg-primary/10 text-primary border-none px-3 font-bold">Premium Member</Badge>
          </div>
          <p className="text-muted-foreground font-medium text-lg">{user.email}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 relative z-10">
          {user.email === ADMIN_EMAIL && (
            <Button className="gap-2 rounded-xl h-12 font-bold shadow-lg" onClick={() => router.push('/admin')}>
              <ShieldCheck className="w-5 h-5" /> Admin Panel
            </Button>
          )}
          <Button variant="outline" className="gap-2 rounded-xl h-12 font-bold border-2" onClick={handleLogout}>
            <LogOut className="w-5 h-5" /> Logout
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-lg bg-white rounded-3xl group hover:scale-[1.02] transition-transform">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-3">
            <div className="bg-blue-100 p-4 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Award className="w-8 h-8" />
            </div>
            <p className="text-3xl font-black">1,420</p>
            <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Total Points</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-lg bg-white rounded-3xl group hover:scale-[1.02] transition-transform">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-3">
            <div className="bg-orange-100 p-4 rounded-2xl text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <History className="w-8 h-8" />
            </div>
            <p className="text-3xl font-black">12</p>
            <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Tests Taken</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-lg bg-white rounded-3xl group hover:scale-[1.02] transition-transform">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-3">
            <div className="bg-green-100 p-4 rounded-2xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <p className="text-3xl font-black">78%</p>
            <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">Accuracy Rate</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
