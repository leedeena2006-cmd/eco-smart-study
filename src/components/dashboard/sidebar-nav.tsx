
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Library, 
  BookOpen, 
  Calendar, 
  Settings, 
  User, 
  LogOut, 
  Leaf, 
  MessageSquare, 
  Trophy,
  Users,
  BarChart3,
  Video
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: any;
}

interface SidebarNavProps {
  role: "student" | "teacher" | "parent";
}

export function SidebarNav({ role }: SidebarNavProps) {
  const pathname = usePathname();

  const navItems: Record<string, NavItem[]> = {
    student: [
      { label: "Dashboard", href: "/dashboard/student", icon: LayoutDashboard },
      { label: "Library", href: "/dashboard/student/library", icon: Library },
      { label: "Assignments", href: "/dashboard/student/assignments", icon: BookOpen },
      { label: "Timetable", href: "/dashboard/student/timetable", icon: Calendar },
      { label: "Quiz System", href: "/dashboard/student/quiz", icon: Trophy },
      { label: "Eco AI Chat", href: "/dashboard/student/ai", icon: MessageSquare },
      { label: "Profile", href: "/dashboard/student/profile", icon: User },
    ],
    teacher: [
      { label: "Dashboard", href: "/dashboard/teacher", icon: LayoutDashboard },
      { label: "My Classes", href: "/dashboard/teacher/classes", icon: Users },
      { label: "Materials", href: "/dashboard/teacher/materials", icon: BookOpen },
      { label: "Assignments", href: "/dashboard/teacher/assignments", icon: BookOpen },
      { label: "Attendance", href: "/dashboard/teacher/attendance", icon: Calendar },
      { label: "AI Assistant", href: "/dashboard/teacher/ai", icon: MessageSquare },
      { label: "Profile", href: "/dashboard/teacher/profile", icon: User },
    ],
    parent: [
      { label: "Overview", href: "/dashboard/parent", icon: LayoutDashboard },
      { label: "Attendance", href: "/dashboard/parent/attendance", icon: Calendar },
      { label: "Grades", href: "/dashboard/parent/grades", icon: BarChart3 },
      { label: "Activity", href: "/dashboard/parent/activity", icon: Video },
      { label: "Profile", href: "/dashboard/parent/profile", icon: User },
    ],
  };

  const currentNav = navItems[role] || [];

  return (
    <aside className="w-64 bg-white border-r flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-2 text-primary">
        <Leaf size={24} fill="currentColor" />
        <span className="font-bold text-lg">Eco-Smart</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {currentNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-500 hover:bg-slate-100"
              )}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t space-y-1">
        <Link 
          href="/dashboard/settings" 
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-100"
        >
          <Settings size={18} />
          Settings
        </Link>
        <Link 
          href="/" 
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50"
        >
          <LogOut size={18} />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}
