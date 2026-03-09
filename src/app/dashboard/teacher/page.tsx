
"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { Users, FileText, Calendar, Video, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TeacherDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Professor Overview</h1>
        <p className="text-slate-500">Managing 4 courses across 2 semesters.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Students" value="482" icon={Users} trend="12" trendUp={true} />
        <StatCard label="Avg. Attendance" value="88%" icon={CheckCircle2} trend="2%" trendUp={false} />
        <StatCard label="Pending Grading" value="34" icon={FileText} subValue="Due in 48h" />
        <StatCard label="Class Hours" value="12h" icon={Clock} subValue="Scheduled this week" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Today's Lectures</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: "Advanced Algorithms", time: "10:00 AM - 11:30 AM", type: "Offline", room: "Hall A" },
              { title: "Distributed Systems", time: "01:00 PM - 02:30 PM", type: "Online", room: "Zoom / Eco-Smart Live" },
            ].map((lec) => (
              <div key={lec.title} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Video size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{lec.title}</h4>
                    <p className="text-xs text-slate-500">{lec.time} • {lec.room}</p>
                  </div>
                </div>
                <Button size="sm" variant={lec.type === "Online" ? "default" : "outline"} className="rounded-lg h-8">
                  {lec.type === "Online" ? "Start Session" : "Mark Attendance"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { student: "Marcus Aurelius", course: "Advanced Algorithms", time: "10 mins ago" },
              { student: "Cleopatra Philopator", course: "Distributed Systems", time: "2h ago" },
              { student: "Alexander Great", course: "Advanced Algorithms", time: "4h ago" },
            ].map((sub, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0 border-slate-50">
                <div>
                  <p className="text-sm font-bold text-slate-800">{sub.student}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{sub.course}</p>
                </div>
                <span className="text-[10px] font-bold text-slate-400">{sub.time}</span>
              </div>
            ))}
            <Button variant="link" className="w-full text-xs text-primary font-bold">View Grading Portal</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
