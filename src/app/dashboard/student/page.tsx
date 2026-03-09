
"use client";

import { StatCard } from "@/components/dashboard/stat-card";
import { PaperWasteCalc } from "@/components/dashboard/paper-waste-calc";
import { StressRelief } from "@/components/dashboard/stress-relief";
import { EcoImpactChart } from "@/components/dashboard/eco-impact-chart";
import { 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText, 
  PlayCircle,
  Trophy,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StudentDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex! 👋</h1>
        <p className="text-slate-500">You've completed <span className="text-primary font-bold">85%</span> of your weekly goals.</p>
      </div>

      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Active Assignments" 
          value="12" 
          subValue="4 due this week" 
          icon={BookOpen} 
          trend="2" 
          trendUp={true} 
        />
        <StatCard 
          label="Attendance" 
          value="94%" 
          subValue="Semester Average" 
          icon={CheckCircle2} 
          trend="1.2%" 
          trendUp={true} 
        />
        <StatCard 
          label="Study Hours" 
          value="28h" 
          subValue="Total this week" 
          icon={Clock} 
          trend="4h" 
          trendUp={false} 
        />
        <StatCard 
          label="Current Rank" 
          value="#14" 
          subValue="Top 5% of Dept" 
          icon={Trophy} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Middle Column: Eco Stats & Study Focus */}
        <div className="lg:col-span-1 space-y-6">
          <PaperWasteCalc />
          <StressRelief />
          
          <Card className="bg-white border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center justify-between">
                <span>Recent Files</span>
                <Button variant="ghost" size="sm" className="text-primary text-xs h-auto p-0 hover:bg-transparent">View Library</Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "Thermodynamics_Lec3.pdf", size: "2.4 MB", type: "PDF" },
                { name: "Java_Spring_Boot_v2.mp4", size: "45 MB", type: "Video" },
                { name: "Final_Research_Draft.docx", size: "120 KB", type: "Doc" },
              ].map((file) => (
                <div key={file.name} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:text-primary group-hover:bg-primary/10">
                    <FileText size={18} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-semibold truncate">{file.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{file.type} • {file.size}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Columns: Upcoming Classes & Eco Impact Chart */}
        <div className="lg:col-span-2 space-y-8">
          {/* Sustainability Trends Graph */}
          <EcoImpactChart />

          {/* Upcoming Schedule */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center justify-between">
                Upcoming Classes
                <span className="text-xs text-slate-400 font-normal">Monday, Oct 24</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { time: "09:00 AM", title: "Artificial Intelligence", room: "Room 402 / Online", prof: "Dr. Sarah Miller", type: "Online" },
                { time: "11:30 AM", title: "Cloud Computing", room: "Lab B", prof: "Prof. Robert Chen", type: "Offline" },
                { time: "02:00 PM", title: "Cybersecurity Basics", room: "Hall 10", prof: "Dr. Sarah Miller", type: "Recording Available" },
              ].map((cls) => (
                <div key={cls.title} className="flex gap-6 p-4 rounded-2xl border border-slate-50 hover:border-primary/20 hover:bg-primary/5 transition-all group">
                  <div className="text-center min-w-[70px]">
                    <p className="text-sm font-bold text-primary">{cls.time}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Start Time</p>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900">{cls.title}</h3>
                    <p className="text-xs text-slate-500">{cls.prof} • {cls.room}</p>
                  </div>
                  <div className="flex items-center">
                    {cls.type === "Online" ? (
                      <Button size="sm" className="bg-accent hover:bg-accent/90 text-white rounded-lg h-8 px-3">
                        Join Class
                      </Button>
                    ) : (
                      <div className="flex items-center gap-1 text-xs text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded">
                        <PlayCircle size={14} /> Recorded
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Assignments Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-sm font-bold">Active Assignments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "Database Schema Design", deadline: "Tomorrow, 11 PM", status: "In Progress" },
                  { title: "ML Model Optimization", deadline: "Oct 28", status: "Pending" },
                ].map((task) => (
                  <div key={task.title} className="space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{task.title}</span>
                      <span className="text-red-500">{task.deadline}</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-2/3" />
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-2 rounded-xl text-xs font-bold border-dashed h-9">
                  View All Assignments <ArrowRight size={14} className="ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-accent/5">
              <CardHeader>
                <CardTitle className="text-sm font-bold text-accent">AI Recommended Quiz</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-accent/20">
                  <p className="text-xs font-bold text-slate-900 mb-1">Microservices Architecture</p>
                  <p className="text-[10px] text-slate-500 mb-3">Based on your recent study history in Java Spring Boot.</p>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white h-8 text-xs font-bold rounded-lg">
                    Start Quiz & Earn Cert
                  </Button>
                </div>
                <p className="text-[10px] text-slate-400 text-center font-medium">92% of students in your class passed this.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
