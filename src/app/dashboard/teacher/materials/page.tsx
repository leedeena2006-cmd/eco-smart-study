
"use client";

import { useState } from "react";
import { 
  Plus, 
  FileText, 
  Video, 
  Search, 
  MoreVertical, 
  Download, 
  Eye, 
  Trash2, 
  Upload,
  BookOpen,
  FolderOpen
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function MaterialsPage() {
  const materials = [
    { id: 1, title: "Lecture 1: Algorithms Complexity", course: "Advanced Algorithms", type: "PDF", size: "2.4 MB", date: "Oct 20, 2024" },
    { id: 2, title: "Recursive Functions Explained", course: "Advanced Algorithms", type: "Video", size: "120 MB", date: "Oct 21, 2024" },
    { id: 3, title: "Distributed Systems Architecture", course: "Distributed Systems", type: "PDF", size: "1.8 MB", date: "Oct 22, 2024" },
    { id: 4, title: "Java Streams API Workshop", course: "Software Engineering", type: "Code", size: "45 KB", date: "Oct 23, 2024" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Course Materials</h1>
          <p className="text-slate-500">Upload and organize resources for your students.</p>
        </div>
        <Button className="rounded-xl font-bold shadow-lg shadow-primary/20">
          <Upload size={18} className="mr-2" /> Upload Resource
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar for Categories */}
        <Card className="lg:col-span-1 h-fit border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-sm font-bold">Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 p-2">
            {[
              { label: "All Materials", count: 24, icon: FolderOpen },
              { label: "Lecture Notes", count: 12, icon: FileText },
              { label: "Video Lectures", count: 4, icon: Video },
              { label: "Recommended Books", count: 8, icon: BookOpen },
            ].map((cat) => (
              <Button key={cat.label} variant="ghost" className="w-full justify-between font-medium text-slate-600 hover:text-primary hover:bg-primary/5 px-4 h-11 rounded-xl">
                <span className="flex items-center gap-3">
                  <cat.icon size={18} /> {cat.label}
                </span>
                <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-bold">{cat.count}</Badge>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl shadow-sm">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input className="pl-9 border-none bg-slate-50 rounded-xl h-10" placeholder="Search by title or course..." />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {materials.map((item) => (
              <Card key={item.id} className="border-none shadow-sm hover:shadow-md transition-all overflow-hidden group">
                <CardContent className="p-4 flex items-center gap-6">
                  <div className={cn(
                    "p-4 rounded-2xl shrink-0",
                    item.type === "PDF" ? "bg-red-50 text-red-500" : item.type === "Video" ? "bg-blue-50 text-blue-500" : "bg-emerald-50 text-emerald-500"
                  )}>
                    {item.type === "Video" ? <Video size={24} /> : <FileText size={24} />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 truncate">{item.title}</h3>
                    <p className="text-xs font-bold text-primary uppercase tracking-tighter mt-1">{item.course}</p>
                    <div className="flex items-center gap-4 mt-2 text-[10px] font-bold text-slate-400 uppercase">
                      <span>{item.type}</span>
                      <span>{item.size}</span>
                      <span>Added: {item.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary rounded-xl">
                      <Eye size={18} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-primary rounded-xl">
                      <Download size={18} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-500 rounded-xl">
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
