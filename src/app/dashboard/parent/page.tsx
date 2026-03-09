
"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { User, CheckCircle2, TrendingUp, Calendar, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function ParentDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Guardian Portal</h1>
        <p className="text-slate-500">Monitoring progress for <span className="text-primary font-bold">Alex Johnson</span>.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Overall Grade" value="3.8" icon={TrendingUp} subValue="GPA Scale" />
        <StatCard label="Attendance" value="94%" icon={CheckCircle2} subValue="Perfect Record" />
        <StatCard label="Assignments" value="92%" icon={AlertCircle} subValue="Completion Rate" />
        <StatCard label="Study Hours" value="32h" icon={Calendar} subValue="Total this week" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Academic Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {[
              { subject: "Artificial Intelligence", grade: "A", progress: 95 },
              { subject: "Cloud Computing", grade: "A-", progress: 88 },
              { subject: "Cybersecurity", grade: "B+", progress: 82 },
              { subject: "Software Engineering", grade: "A", progress: 91 },
            ].map((item) => (
              <div key={item.subject} className="space-y-2">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-bold text-slate-800">{item.subject}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Current Grade: {item.grade}</p>
                  </div>
                  <span className="text-xs font-bold text-primary">{item.progress}%</span>
                </div>
                <Progress value={item.progress} className="h-2 bg-slate-100" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { type: "Quiz", detail: "Completed 'Advanced ML' Quiz", score: "92/100", time: "Today" },
              { type: "Class", detail: "Attended Cloud Computing Lec", score: "Present", time: "Yesterday" },
              { type: "Assignment", detail: "Submitted DB Design Project", score: "Pending", time: "2 days ago" },
            ].map((feed, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-1.5 h-auto bg-primary/20 rounded-full shrink-0" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{feed.type} • {feed.time}</p>
                  <p className="text-sm font-bold text-slate-800">{feed.detail}</p>
                  <p className="text-xs text-primary font-bold">{feed.score}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
