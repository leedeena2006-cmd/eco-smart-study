
"use client";

import { useState } from "react";
import { 
  BookOpen, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText, 
  AlertCircle,
  Search,
  MoreVertical,
  Upload
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

interface Assignment {
  id: string;
  title: string;
  course: string;
  deadline: string;
  status: "Pending" | "In Progress" | "Submitted";
  progress: number;
  priority: "High" | "Medium" | "Low";
}

const initialAssignments: Assignment[] = [
  {
    id: "asgn-1",
    title: "Database Schema Design Project",
    course: "Database Systems",
    deadline: "Oct 26, 2024",
    status: "In Progress",
    progress: 65,
    priority: "High",
  },
  {
    id: "asgn-2",
    title: "Machine Learning Model Optimization",
    course: "Artificial Intelligence",
    deadline: "Oct 28, 2024",
    status: "Pending",
    progress: 0,
    priority: "Medium",
  },
  {
    id: "asgn-3",
    title: "Cloud Infrastructure Setup Lab",
    course: "Cloud Computing",
    deadline: "Oct 24, 2024",
    status: "Submitted",
    progress: 100,
    priority: "High",
  },
  {
    id: "asgn-4",
    title: "Cybersecurity Ethics Essay",
    course: "Cybersecurity Basics",
    deadline: "Nov 02, 2024",
    status: "Pending",
    progress: 0,
    priority: "Low",
  },
];

export default function AssignmentsPage() {
  const [assignments] = useState<Assignment[]>(initialAssignments);
  const [search, setSearch] = useState("");

  const filtered = assignments.filter(a => 
    a.title.toLowerCase().includes(search.toLowerCase()) || 
    a.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Assignments</h1>
          <p className="text-slate-500">Track your tasks and submit your work digitally.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search tasks..." 
            className="pl-10 rounded-xl bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filtered.map((asgn) => (
          <Card key={asgn.id} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden bg-white">
            <div className="flex flex-col md:flex-row">
              <div className={cn(
                "w-full md:w-2 h-2 md:h-auto shrink-0",
                asgn.priority === "High" ? "bg-red-500" : asgn.priority === "Medium" ? "bg-amber-500" : "bg-emerald-500"
              )} />
              <CardContent className="p-6 flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">{asgn.title}</h3>
                      <Badge variant={asgn.status === "Submitted" ? "secondary" : "outline"} className={cn(
                        "text-[10px] font-bold uppercase",
                        asgn.status === "Submitted" ? "bg-emerald-100 text-emerald-700 border-none" : ""
                      )}>
                        {asgn.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-bold text-primary uppercase tracking-tighter">{asgn.course}</p>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar size={16} />
                      <span className="text-xs font-bold">{asgn.deadline}</span>
                    </div>
                    <div className="w-32 space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>PROGRESS</span>
                        <span>{asgn.progress}%</span>
                      </div>
                      <Progress value={asgn.progress} className="h-1.5" />
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="rounded-lg h-9">
                        <FileText size={14} className="mr-2" /> Details
                      </Button>
                      {asgn.status !== "Submitted" && (
                        <Button size="sm" className="rounded-lg h-9 bg-accent hover:bg-accent/90">
                          <Upload size={14} className="mr-2" /> Submit
                        </Button>
                      )}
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
