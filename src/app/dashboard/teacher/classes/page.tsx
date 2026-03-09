
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, MoreVertical, Search, ArrowRight, UserPlus, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function MyClassesPage() {
  const courses = [
    { 
      id: "cs-401", 
      title: "Advanced Algorithms", 
      students: 124, 
      assignments: 8, 
      avgGrade: "A-", 
      progress: 75,
      nextSession: "Today, 10:00 AM"
    },
    { 
      id: "cs-302", 
      title: "Distributed Systems", 
      students: 86, 
      assignments: 5, 
      avgGrade: "B+", 
      progress: 60,
      nextSession: "Today, 01:00 PM"
    },
    { 
      id: "cs-205", 
      title: "Software Engineering", 
      students: 142, 
      assignments: 12, 
      avgGrade: "A", 
      progress: 45,
      nextSession: "Tomorrow, 09:00 AM"
    },
    { 
      id: "cs-101", 
      title: "Intro to Computing", 
      students: 210, 
      assignments: 4, 
      avgGrade: "B", 
      progress: 90,
      nextSession: "Wed, 11:30 AM"
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">My Classes</h1>
          <p className="text-slate-500">Manage your students, course materials, and progress.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl font-bold">
            <UserPlus size={18} className="mr-2" /> Add Student
          </Button>
          <Button className="rounded-xl font-bold">
            <Plus size={18} className="mr-2" /> New Course
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input className="pl-10 border-none bg-slate-50 rounded-xl" placeholder="Search courses or student IDs..." />
        </div>
        <Button variant="ghost" size="sm" className="font-bold text-slate-500">Filters</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden group">
            <div className="h-2 w-full bg-primary/20 group-hover:bg-primary transition-colors" />
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <div>
                  <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold uppercase mb-2">
                    {course.id}
                  </Badge>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                </div>
                <Button variant="ghost" size="icon" className="text-slate-400">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Students</p>
                  <p className="text-lg font-bold text-slate-900">{course.students}</p>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Grade</p>
                  <p className="text-lg font-bold text-primary">{course.avgGrade}</p>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-xl">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Tasks</p>
                  <p className="text-lg font-bold text-slate-900">{course.assignments}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>SYLLABUS PROGRESS</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: `${course.progress}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <Calendar size={14} /> Next: {course.nextSession}
                </div>
                <Button variant="ghost" size="sm" className="text-primary font-bold hover:bg-primary/5">
                  Manage Class <ArrowRight size={14} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Plus } from "lucide-react";
