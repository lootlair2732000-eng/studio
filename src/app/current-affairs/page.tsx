
"use client"

import { useState } from 'react';
import { 
  Newspaper, Calendar, ArrowRight, Sparkles, 
  Search, BookOpen, Share2, Bookmark, Flame
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CURRENT_AFFAIRS_NEWS } from '@/lib/mock-data';
import Link from 'next/link';

export default function CurrentAffairsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Flame className="w-5 h-5 fill-primary" />
            <span className="text-sm font-black uppercase tracking-widest">Trending Now</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900">Current Affairs</h1>
          <p className="text-muted-foreground font-medium">डेली अपडेट्स और समसामयिकी के साथ अपडेट रहें।</p>
        </div>
        <div className="flex gap-2">
          <Button className="rounded-xl shadow-lg shadow-primary/10 gap-2" asChild>
            <Link href="/test/current-affairs">
              <BookOpen className="w-4 h-4" /> Start CA Quiz
            </Link>
          </Button>
          <Button variant="outline" className="rounded-xl border-2 gap-2">
            <Bookmark className="w-4 h-4" /> Saved News
          </Button>
        </div>
      </div>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
        <Input 
          placeholder="खबरें खोजें (Search news)..." 
          className="pl-12 h-14 text-lg rounded-2xl border-2 bg-white shadow-sm transition-all focus:ring-4 focus:ring-primary/10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {CURRENT_AFFAIRS_NEWS.map((news) => (
            <Card key={news.id} className="border-none shadow-md rounded-3xl overflow-hidden hover:shadow-xl transition-all group">
              <CardHeader className="p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="bg-primary/5 text-primary rounded-lg border-none">
                    {news.category}
                  </Badge>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    {news.date}
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
                  {news.title}
                </CardTitle>
                <p className="text-slate-600 leading-relaxed">
                  {news.description}
                </p>
              </CardHeader>
              <CardFooter className="p-6 md:p-8 pt-0 flex justify-between items-center border-t bg-slate-50/50">
                <Button variant="ghost" className="text-primary font-bold hover:bg-primary/5 rounded-xl gap-2">
                  पूरा पढ़ें <ArrowRight className="w-4 h-4" />
                </Button>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="rounded-xl">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="space-y-8">
          <Card className="bg-slate-900 text-white rounded-[2.5rem] border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 bg-white/5 -rotate-12 translate-x-4 -translate-y-4 rounded-full" />
            <CardHeader className="p-8 relative z-10">
              <Sparkles className="w-8 h-8 text-primary mb-4" />
              <CardTitle className="text-2xl font-bold">AI News Summary</CardTitle>
              <CardDescription className="text-slate-400">
                आज की मुख्य खबरों का सारांश AI द्वारा तैयार किया गया है।
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 relative z-10 space-y-4">
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-sm leading-relaxed">
                आज रक्षा क्षेत्र में भारत ने नई ऊंचाइयां छुई हैं। खेल जगत में आईपीएल की चर्चा जोरों पर है...
              </div>
              <Button className="w-full bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-bold">
                Generate Full Summary
              </Button>
            </CardContent>
          </Card>

          <section className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Archive
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {['May', 'April', 'March', 'February'].map((m) => (
                <Button key={m} variant="outline" className="rounded-xl border-2 h-12 font-bold justify-between px-4">
                  {m} 2024 <ArrowRight className="w-3 h-3 text-slate-300" />
                </Button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
