
"use client";

import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  FileText, 
  Clock, 
  Users, 
  CheckCircle2, 
  AlertCircle,
  Calendar,
  MoreVertical,
  ArrowRight
} from "lucide-react";

export default function TeacherAssignmentsPage() {
  const assignments = [
    { 
      id: "asgn-1", 
      title: "Neural Network Implementation", 
      course: "Advanced Algorithms", 
      submissions: 84, 
      total: 124, 
      deadline: "Oct 28, 2024",
      status: "Active"
    },
    { 
      id: "asgn-2", 
      title: "Distributed Ledger Lab", 
      course: "Distributed Systems", 
      submissions: 12, 
      total: 86, 
      deadline: "Oct 30, 2024",
      status: "Active"
    },
    { 
      id: "asgn-3", 
      title: "Binary Tree Search Efficiency", 
      course: "Advanced Algorithms", 
      submissions: 124, 
      total: 124, 
      deadline: "Oct 20, 2024",
      status: "Grading Complete"
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Assignments & Grading</h1>
          <p className="text-slate-500">Track student progress and evaluate digital submissions.</p>
        </div>
        <Button className="rounded-xl font-bold shadow-lg shadow-primary/20">
          <Plus size={18} className="mr-2" /> New Assignment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-primary text-white">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase opacity-70 mb-2">Total Pending</p>
            <p className="text-4xl font-black">114</p>
            <p className="text-xs mt-4 flex items-center gap-2">
              <AlertCircle size={14} /> 24 submissions overdue for grading
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase text-slate-400 mb-2">Grading Rate</p>
            <p className="text-4xl font-black text-slate-900">82%</p>
            <Progress value={82} className="h-2 mt-4" />
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-accent text-accent-foreground">
          <CardContent className="p-6">
            <p className="text-xs font-bold uppercase opacity-70 mb-2">Avg. Score</p>
            <p className="text-4xl font-black">74/100</p>
            <p className="text-xs mt-4 flex items-center gap-2 font-bold uppercase tracking-tighter">
              <Users size={14} /> +4% from last semester
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 px-1">Active Tasks</h2>
        {assignments.map((asgn) => (
          <Card key={asgn.id} className="border-none shadow-sm hover:shadow-md transition-all group overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className={cn(
                "w-full md:w-2 h-2 md:h-auto shrink-0",
                asgn.status === "Active" ? "bg-primary" : "bg-emerald-500"
              )} />
              <CardContent className="p-6 flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{asgn.title}</h3>
                      <Badge variant={asgn.status === "Active" ? "outline" : "secondary"} className={cn(
                        "text-[9px] font-black uppercase tracking-widest",
                        asgn.status === "Grading Complete" ? "bg-emerald-100 text-emerald-700 border-none" : ""
                      )}>
                        {asgn.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-bold text-primary uppercase tracking-tighter">{asgn.course}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-8">
                    <div className="text-center min-w-[100px]">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Submissions</p>
                      <p className="text-sm font-bold text-slate-900">
                        {asgn.submissions} <span className="text-slate-300">/ {asgn.total}</span>
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 text-slate-500 min-w-[120px]">
                      <Calendar size={16} />
                      <span className="text-xs font-bold uppercase tracking-tight">{asgn.deadline}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="rounded-xl h-10 px-6 font-bold text-xs border-slate-200">
                        Edit
                      </Button>
                      <Button className="rounded-xl h-10 px-6 font-bold text-xs shadow-md">
                        Review {asgn.submissions > 0 && `(${asgn.submissions})`}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
