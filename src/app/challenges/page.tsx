
"use client"

import { useState } from 'react';
import { 
  Trophy, Users, Swords, Zap, Timer, 
  Target, Award, Star, Loader2, Sparkles,
  Search, ShieldCheck, Flame
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';

export default function ChallengesPage() {
  const [isSearching, setIsSearching] = useState(false);

  const activeChallenges = [
    {
      id: 'c1',
      title: 'GK Rapid Fire',
      players: 1240,
      reward: '500 Points',
      endsIn: '2h 14m',
      icon: Zap,
      color: 'bg-amber-100 text-amber-600'
    },
    {
      id: 'c2',
      title: 'Math Grand Prix',
      players: 840,
      reward: '1200 Points',
      endsIn: '5h 45m',
      icon: Target,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'c3',
      title: 'Hindi Vocabulary Master',
      players: 2100,
      reward: '300 Points',
      endsIn: '42m',
      icon: Award,
      color: 'bg-green-100 text-green-600'
    }
  ];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-10 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-accent">
            <Swords className="w-6 h-6" />
            <span className="text-sm font-black uppercase tracking-widest">Global Arena</span>
          </div>
          <h1 className="text-4xl font-black">Live Challenges</h1>
          <p className="text-muted-foreground font-medium">दूसरे छात्रों के साथ मुकाबला करें और रैंक सुधारें।</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-2xl border shadow-inner">
          <Button variant="ghost" className="rounded-xl px-6 bg-white shadow-sm font-bold">Daily</Button>
          <Button variant="ghost" className="rounded-xl px-6 font-bold text-slate-500">Weekly</Button>
          <Button variant="ghost" className="rounded-xl px-6 font-bold text-slate-500">Monthly</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              Active Battles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeChallenges.map((challenge) => {
                const Icon = challenge.icon;
                return (
                  <Card key={challenge.id} className="border-none shadow-lg rounded-[2rem] overflow-hidden hover:scale-[1.03] transition-transform group cursor-pointer">
                    <CardHeader className="p-6 pb-4">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`${challenge.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                          <Icon className="w-8 h-8" />
                        </div>
                        <Badge variant="outline" className="rounded-full border-2 gap-1 px-3 py-1 font-bold text-xs">
                          <Timer className="w-3 h-3" /> {challenge.endsIn}
                        </Badge>
                      </div>
                      <CardTitle className="text-xl font-bold">{challenge.title}</CardTitle>
                      <CardDescription className="font-medium">{challenge.players} players joined</CardDescription>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 space-y-4">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span className="text-sm font-black text-slate-700">{challenge.reward}</span>
                      </div>
                      <Progress value={Math.random() * 100} className="h-2 bg-slate-100" />
                    </CardContent>
                    <CardFooter className="p-6 pt-0">
                      <Button className="w-full rounded-xl font-bold shadow-lg shadow-primary/10">Join Challenge</Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </section>

          <Card className="border-none shadow-xl rounded-[2.5rem] bg-slate-900 text-white overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
             <CardHeader className="p-10 text-center relative z-10 space-y-4">
                <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2">
                   <Swords className="w-8 h-8" />
                </div>
                <CardTitle className="text-3xl font-black">Random Matchmaking</CardTitle>
                <CardDescription className="text-slate-400 text-lg">
                  अपने स्तर के छात्र के साथ 1v1 मुकाबला करें।
                </CardDescription>
                <div className="pt-4">
                  <Button 
                    size="lg" 
                    className="h-14 px-12 rounded-2xl text-lg font-bold shadow-2xl bg-primary hover:bg-primary/90 transition-all gap-3"
                    onClick={() => setIsSearching(true)}
                    disabled={isSearching}
                  >
                    {isSearching ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShieldCheck className="w-6 h-6" />}
                    {isSearching ? "Searching for Opponent..." : "Start Quick Battle"}
                  </Button>
                </div>
             </CardHeader>
          </Card>
        </div>

        <div className="space-y-8">
           <Card className="border-none shadow-lg rounded-[2rem] bg-white overflow-hidden">
             <CardHeader className="p-8 border-b bg-slate-50/50">
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                   <Trophy className="w-5 h-5 text-amber-500" />
                   Today's Top Warriors
                </CardTitle>
             </CardHeader>
             <CardContent className="p-0">
                <div className="divide-y">
                   {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-4 p-5 hover:bg-slate-50 transition-colors">
                         <div className="w-8 font-black text-slate-300">#{i}</div>
                         <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                            <AvatarImage src={`https://picsum.photos/seed/p${i}/100`} />
                            <AvatarFallback>U</AvatarFallback>
                         </Avatar>
                         <div className="flex-1">
                            <p className="font-bold text-sm">Warrior {i*242}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-black">Level {i + 12}</p>
                         </div>
                         <div className="text-right">
                            <p className="font-black text-primary text-sm">{(6-i) * 120}</p>
                            <p className="text-[10px] text-muted-foreground uppercase font-black">Wins</p>
                         </div>
                      </div>
                   ))}
                </div>
             </CardContent>
             <CardFooter className="p-6 border-t bg-slate-50/50">
                <Button variant="ghost" className="w-full text-slate-400 font-bold" asChild>
                   <Link href="/leaderboard">View Full Rankings</Link>
                </Button>
             </CardFooter>
           </Card>

           <Card className="bg-accent/5 border-accent/20 rounded-[2rem] border-2 border-dashed">
             <CardContent className="p-8 text-center space-y-4">
                <div className="bg-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto">
                   <Star className="w-6 h-6 text-accent fill-accent" />
                </div>
                <div className="space-y-1">
                   <p className="font-bold">Next Grand Challenge</p>
                   <p className="text-xs text-muted-foreground">Starts in 12 hours</p>
                </div>
                <Badge variant="secondary" className="bg-accent/10 text-accent font-bold">Total Prize: 50,000 Pts</Badge>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
