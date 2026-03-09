
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  Download,
  MoreVertical
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export default function AttendancePage() {
  const currentSession = {
    title: "Advanced Algorithms - Lec 12",
    time: "10:00 AM - 11:30 AM",
    room: "Hall 402",
    present: 112,
    total: 124,
    startTime: "10:05 AM"
  };

  const attendanceLog = [
    { student: "Marcus Aurelius", id: "CS-2024-001", status: "Present", time: "09:58 AM" },
    { student: "Cleopatra Philopator", id: "CS-2024-023", status: "Present", time: "10:01 AM" },
    { student: "Alexander Great", id: "CS-2024-012", status: "Late", time: "10:12 AM" },
    { student: "Marie Curie", id: "CS-2024-045", status: "Absent", time: "-" },
    { student: "Isaac Newton", id: "CS-2024-032", status: "Present", time: "09:55 AM" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Digital Register</h1>
          <p className="text-slate-500">Manage classroom attendance and export logs.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl font-bold">
            <Download size={18} className="mr-2" /> Export Log
          </Button>
          <Button className="rounded-xl font-bold bg-primary">
            <CheckCircle2 size={18} className="mr-2" /> Complete Session
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Session Card */}
        <Card className="lg:col-span-1 border-none shadow-sm bg-white overflow-hidden">
          <div className="h-2 w-full bg-accent" />
          <CardHeader>
            <Badge className="w-fit bg-emerald-100 text-emerald-700 border-none text-[10px] font-black uppercase mb-2">LIVE SESSION</Badge>
            <CardTitle className="text-xl font-bold">{currentSession.title}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Clock size={14} /> {currentSession.time} • {currentSession.room}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="text-center py-6 bg-slate-50 rounded-3xl">
              <p className="text-5xl font-black text-slate-900">
                {currentSession.present} <span className="text-2xl text-slate-300">/ {currentSession.total}</span>
              </p>
              <p className="text-xs font-bold text-slate-400 uppercase mt-2 tracking-widest">Students Present</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-500">ATTENDANCE QUOTA</span>
                <span className="text-primary">{Math.round((currentSession.present / currentSession.total) * 100)}%</span>
              </div>
              <Progress value={(currentSession.present / currentSession.total) * 100} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border rounded-2xl flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Started At</span>
                <span className="font-bold text-slate-900">{currentSession.startTime}</span>
              </div>
              <div className="p-4 border rounded-2xl flex flex-col items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Late Entry</span>
                <span className="font-bold text-amber-600">3 Students</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Log */}
        <Card className="lg:col-span-2 border-none shadow-sm h-full flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-bold">Student Log</CardTitle>
              <CardDescription>Real-time check-ins for current lecture</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative w-48">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <Input className="pl-9 h-9 border-none bg-slate-100 rounded-lg text-xs" placeholder="Filter student..." />
              </div>
              <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg">
                <Filter size={16} />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-y">
                  <tr className="text-[10px] font-black uppercase text-slate-400">
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Check-in Time</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {attendanceLog.map((log) => (
                    <tr key={log.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-slate-800">{log.student}</p>
                        <p className="text-[10px] text-slate-400 font-medium">{log.id}</p>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className={cn(
                          "text-[9px] font-black uppercase border-none px-2 py-0.5",
                          log.status === "Present" ? "bg-emerald-50 text-emerald-600" : 
                          log.status === "Late" ? "bg-amber-50 text-amber-600" : "bg-red-50 text-red-600"
                        )}>
                          {log.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-500">
                        {log.time}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-300 group-hover:text-slate-500">
                          <MoreVertical size={16} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
          <div className="p-4 border-t bg-slate-50/50 text-center">
            <Button variant="link" className="text-xs font-bold text-primary">View Attendance Trends</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
