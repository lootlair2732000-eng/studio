import { Trophy, Medal, Star, User } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { LEADERBOARD } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function LeaderboardPage() {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col items-center text-center space-y-4 mb-8">
        <div className="bg-primary/10 p-4 rounded-full">
          <Trophy className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold">Global Leaderboard</h1>
        <p className="text-muted-foreground">Top performers in Indian Government Exam Prep</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Top 3 Visuals (Optional/Future) */}

        <Card className="border-none shadow-lg overflow-hidden">
          <CardHeader className="bg-slate-50 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Rankings</CardTitle>
              <Badge variant="outline" className="bg-white">Monthly</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {LEADERBOARD.map((entry, i) => {
                const isTop3 = entry.rank <= 3;
                return (
                  <div 
                    key={entry.rank} 
                    className={cn(
                      "flex items-center p-4 md:p-6 transition-colors hover:bg-slate-50/50",
                      i === 0 && "bg-primary/5"
                    )}
                  >
                    <div className="w-12 flex justify-center font-bold text-lg text-slate-400">
                      {entry.rank === 1 ? <Medal className="text-yellow-500 w-6 h-6" /> :
                       entry.rank === 2 ? <Medal className="text-slate-400 w-6 h-6" /> :
                       entry.rank === 3 ? <Medal className="text-amber-600 w-6 h-6" /> :
                       entry.rank}
                    </div>
                    
                    <div className="flex-1 flex items-center gap-4">
                      <Avatar className="h-10 w-10 border-2 border-white shadow-sm">
                        <AvatarImage src={`https://picsum.photos/seed/${entry.rank}/100`} />
                        <AvatarFallback><User /></AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-bold text-slate-800">{entry.name}</p>
                        <p className="text-xs text-muted-foreground">{entry.testsTaken} tests completed</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-black text-xl text-primary">{entry.score}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Points</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* User's current rank snippet */}
        <Card className="bg-slate-900 text-white border-none">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                124
              </div>
              <div>
                <p className="font-bold">Your Current Rank</p>
                <p className="text-sm text-slate-400">Keep practicing to reach top 100!</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">1420</p>
              <p className="text-xs text-slate-400">Total Points</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
