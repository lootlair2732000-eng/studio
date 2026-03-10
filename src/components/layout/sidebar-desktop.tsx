
"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Trophy, User, BookOpen, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';

const ADMIN_EMAIL = 'admin@gmail.com';

export function SidebarDesktop() {
  const pathname = usePathname();
  const { user } = useUser();

  const navItems = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Mock Tests', icon: BookOpen, href: '/subjects' },
    { label: 'Leaderboard', icon: Trophy, href: '/leaderboard' },
    { label: 'Profile', icon: User, href: '/profile' },
  ];

  // Add Admin Panel link only if user is admin
  if (user?.email === ADMIN_EMAIL) {
    navItems.push({ label: 'Admin Panel', icon: LayoutDashboard, href: '/admin' });
  }

  if (pathname.includes('/test/')) return null;

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-white h-screen sticky top-0">
      <div className="p-6">
        <h1 className="text-xl font-bold text-primary flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          Smart Mock Test
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium",
                isActive 
                  ? "bg-primary text-white" 
                  : "text-muted-foreground hover:bg-muted hover:text-primary"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t">
        <div className="bg-muted/50 rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-1">Signed in as</p>
          <p className="text-sm font-semibold truncate">{user?.email || 'Guest'}</p>
        </div>
      </div>
    </aside>
  );
}
