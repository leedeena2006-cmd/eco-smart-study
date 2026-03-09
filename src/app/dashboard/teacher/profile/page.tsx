
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Mail, 
  Building, 
  Calendar, 
  Award, 
  Settings, 
  Briefcase,
  FileText
} from "lucide-react";

export default function TeacherProfilePage() {
  const teacher = {
    name: "Dr. Sarah Miller",
    id: "PROF-2024-102",
    email: "sarah.miller@university.edu",
    dept: "Department of Computer Science",
    role: "Senior Professor",
    courses: ["Advanced Algorithms", "Software Engineering", "AI Ethics"],
    joined: "Aug 2018",
    avatar: "https://picsum.photos/seed/prof1/200/200"
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Professor Profile</h1>
          <p className="text-slate-500">Academic records and teaching credentials.</p>
        </div>
        <Button variant="outline" className="rounded-xl">
          <Settings size={18} className="mr-2" /> Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm text-center bg-white overflow-hidden">
            <div className="h-24 bg-accent" />
            <CardContent className="pt-0 -mt-12 pb-8">
              <Avatar className="h-24 w-24 border-4 border-white shadow-xl mx-auto">
                <AvatarImage src={teacher.avatar} />
                <AvatarFallback>SM</AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold mt-4 text-slate-900">{teacher.name}</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{teacher.role}</p>
              
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary">Ph.D. Computer Science</Badge>
                <Badge variant="secondary" className="bg-primary/10 text-primary">Senior Fellow</Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-slate-900 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Award size={16} className="text-accent" /> Professional Impact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-70">Students Taught</span>
                <span className="font-bold">1,400+</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-70">Papers Published</span>
                <span className="font-bold">24</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-70">Eco-Savings Impact</span>
                <span className="font-bold text-accent">+42k Pages</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Academic Identity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold text-slate-400 uppercase">Department</Label>
                  <p className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Building size={16} className="text-primary" /> {teacher.dept}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold text-slate-400 uppercase">Email</Label>
                  <p className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Mail size={16} className="text-primary" /> {teacher.email}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold text-slate-400 uppercase">Staff ID</Label>
                  <p className="flex items-center gap-2 text-sm font-bold text-slate-800 font-mono">
                    <Briefcase size={16} className="text-primary" /> {teacher.id}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-bold text-slate-400 uppercase">Member Since</Label>
                  <p className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <Calendar size={16} className="text-primary" /> {teacher.joined}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Active Courses</CardTitle>
              <CardDescription>Courses currently managed this semester.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {teacher.courses.map((course) => (
                <div key={course} className="flex items-center justify-between p-4 rounded-xl border bg-slate-50/50 group hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <FileText size={18} />
                    </div>
                    <p className="text-sm font-bold text-slate-800">{course}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs font-bold text-primary">Manage Syllabus</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
