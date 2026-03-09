
"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { 
  Users, 
  FileText, 
  Calendar, 
  Video, 
  Clock, 
  CheckCircle2, 
  Plus, 
  BookOpen, 
  MessageSquare,
  ArrowRight,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function TeacherDashboard() {
  const quickActions = [
    { label: "Create Quiz", icon: Plus, href: "/dashboard/teacher/ai", color: "bg-primary text-white" },
    { label: "New Assignment", icon: FileText, href: "/dashboard/teacher/assignments", color: "bg-accent text-accent-foreground" },
    { label: "Upload Material", icon: BookOpen, href: "/dashboard/teacher/materials", color: "bg-slate-800 text-white" },
    { label: "Class Chat", icon: MessageSquare, href: "#", color: "bg-emerald-500 text-white" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Professor Dashboard</h1>
          <p className="text-slate-500">Welcome back, Dr. Miller. Here's your academic overview for today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl font-bold border-slate-200">
            Export Report
          </Button>
          <Button className="rounded-xl font-bold bg-primary shadow-lg shadow-primary/20">
            Launch Live Lecture
          </Button>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Students" value="482" icon={Users} trend="12" trendUp={true} />
        <StatCard label="Avg. Attendance" value="88%" icon={CheckCircle2} trend="2%" trendUp={false} />
        <StatCard label="Pending Grading" value="34" icon={AlertCircle} subValue="12 urgent" />
        <StatCard label="Eco Impact" value="1.2k" icon={TrendingUp} subValue="Pages saved" className="bg-emerald-50 border-emerald-100" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Quick Actions & Schedule */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Card className="hover:scale-[1.02] transition-transform cursor-pointer border-none shadow-sm overflow-hidden group">
                  <CardContent className="p-4 flex flex-col items-center justify-center text-center space-y-3">
                    <div className={cn("p-3 rounded-2xl", action.color)}>
                      <action.icon size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-700 group-hover:text-primary">{action.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Today's Lectures */}
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">Today's Schedule</CardTitle>
                <CardDescription>Monday, Oct 24, 2024</CardDescription>
              </div>
              <Badge variant="outline" className="font-bold">2 Sessions Remaining</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: "Advanced Algorithms", time: "10:00 AM - 11:30 AM", type: "Offline", room: "Hall A", students: 124 },
                { title: "Distributed Systems", time: "01:00 PM - 02:30 PM", type: "Online", room: "Zoom / Eco-Smart Live", students: 86 },
              ].map((lec) => (
                <div key={lec.title} className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 transition-all">
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl bg-primary text-white h-fit shadow-md">
                      {lec.type === "Online" ? <Video size={20} /> : <Users size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{lec.title}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                        <p className="text-xs text-slate-500 flex items-center gap-1"><Clock size={14} /> {lec.time}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 font-bold"><BookOpen size={14} /> {lec.room}</p>
                        <p className="text-xs text-primary font-bold">{lec.students} Enrolled</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <Button size="sm" variant={lec.type === "Online" ? "default" : "outline"} className="rounded-lg h-9 w-full md:w-auto font-bold">
                      {lec.type === "Online" ? "Start Session" : "Mark Attendance"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right: Submissions & Activity */}
        <div className="space-y-8">
          <Card className="border-none shadow-sm h-full flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Recent Submissions</CardTitle>
              <CardDescription>Waiting for review</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
              {[
                { student: "Marcus Aurelius", course: "Advanced Algorithms", time: "10 mins ago", status: "Urgent" },
                { student: "Cleopatra Philopator", course: "Distributed Systems", time: "2h ago", status: "Normal" },
                { student: "Alexander Great", course: "Advanced Algorithms", time: "4h ago", status: "Normal" },
                { student: "Marie Curie", course: "Quantum Basics", time: "Yesterday", status: "Late" },
              ].map((sub, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-auto bg-primary/20 rounded-full group-hover:bg-primary transition-colors" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">{sub.student}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">{sub.course}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400">{sub.time}</p>
                    {sub.status === "Urgent" && <Badge className="bg-red-100 text-red-600 border-none text-[8px] h-4">URGENT</Badge>}
                  </div>
                </div>
              ))}
            </CardContent>
            <div className="p-4 border-t bg-slate-50/50">
              <Button variant="link" className="w-full text-xs text-primary font-bold group">
                Open Grading Portal <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>

          <Card className="bg-primary text-white border-none shadow-xl">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-accent" />
                <h3 className="font-bold text-sm tracking-wide">ECO PERFORMANCE</h3>
              </div>
              <p className="text-xs opacity-80 leading-relaxed">
                Your courses have successfully transitioned to **92% paperless** this semester. You've saved approximately 4,200 sheets of paper.
              </p>
              <Button size="sm" className="w-full bg-accent text-primary hover:bg-accent/90 font-bold">
                View Eco-Badge
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
